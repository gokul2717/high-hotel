import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { AdminLoginModal } from './components/AdminLoginModal';
import { BillHistoryModal, BillRecord } from './components/BillHistoryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MenuSessionView } from './components/MenuSessionView';
import { INITIAL_MENU_ITEMS, MEAL_CONFIGS } from './data/menuData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { CartItem, MealSession, MenuItem, PageRoute } from './types/menu';

const CART_STORAGE_KEY = 'spice_route_cart';
const MAX_QTY = 10;

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'breakfast' || hash === 'lunch' || hash === 'dinner' || hash === 'home') {
    return hash;
  }
  return 'home';
}

function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => getPageFromHash());
  const [cart, setCart] = useState<CartItem[]>(() => loadCartFromStorage());

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [customDishes, setCustomDishes] = useState<MenuItem[]>([]);
  const [hiddenDefaultIds, setHiddenDefaultIds] = useState<Record<string, boolean>>({});
  const [menuLoading, setMenuLoading] = useState(true);

  const [submittingDish, setSubmittingDish] = useState(false);
  const [submittingBill, setSubmittingBill] = useState(false);

  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [billHistoryOpen, setBillHistoryOpen] = useState(false);
  const [bills, setBills] = useState<BillRecord[]>([]);
  const [billsLoading, setBillsLoading] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  // Sync URL hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist shared cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  // Firebase Auth Readiness Gate + Admin Verification
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL && nextUser.emailVerified) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch (error) {
        setIsAdmin(false);
        handleFirestoreError(error, OperationType.GET, `admins/${nextUser.uid}`);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsubscribe();
  }, []);

  // Load Firestore custom menu items and removed-default overrides
  const loadMenuFromFirestore = useCallback(async () => {
    setMenuLoading(true);
    try {
      const itemsQuery = query(
        collection(db, 'menuItems'),
        where('session', 'in', ['breakfast', 'lunch', 'dinner']),
        limit(100)
      );
      const overridesQuery = query(
        collection(db, 'menuOverrides'),
        where('session', 'in', ['breakfast', 'lunch', 'dinner']),
        limit(100)
      );

      const [itemsSnap, overridesSnap] = await Promise.all([
        getDocs(itemsQuery),
        getDocs(overridesQuery),
      ]);

      const loadedCustom: MenuItem[] = itemsSnap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          name: String(d.name ?? ''),
          description: String(d.description ?? ''),
          price: Number(d.price ?? 0),
          veg: Boolean(d.veg),
          session: (d.session as MealSession) ?? 'breakfast',
          image: String(d.image ?? ''),
        };
      });

      const hiddenMap: Record<string, boolean> = {};
      overridesSnap.docs.forEach((docSnap) => {
        const d = docSnap.data();
        if (d.hidden === true) {
          hiddenMap[docSnap.id] = true;
        }
      });

      setCustomDishes(loadedCustom);
      setHiddenDefaultIds(hiddenMap);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'menuItems');
    } finally {
      setMenuLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMenuFromFirestore();
  }, [loadMenuFromFirestore]);

  // Load saved bills for Admin
  const loadBills = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setBillsLoading(true);
    try {
      const billsQuery = query(
        collection(db, 'bills'),
        orderBy('createdAt', 'desc'),
        limit(25)
      );
      const snap = await getDocs(billsQuery);
      const loaded: BillRecord[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        const createdAtTs = d.createdAt as Timestamp | undefined;
        return {
          id: docSnap.id,
          billNumber: String(d.billNumber ?? docSnap.id),
          subtotal: Number(d.subtotal ?? 0),
          gstAmount: Number(d.gstAmount ?? 0),
          totalAmount: Number(d.totalAmount ?? 0),
          itemCount: Number(d.itemCount ?? 0),
          items: Array.isArray(d.items) ? (d.items as CartItem[]) : [],
          createdAtText: createdAtTs ? createdAtTs.toDate().toLocaleString('en-IN') : 'Just now',
        };
      });
      setBills(loaded);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'bills');
    } finally {
      setBillsLoading(false);
    }
  }, [authReady, isAdmin]);

  const handleNavigate = (page: PageRoute, scrollToBilling?: boolean) => {
    setActivePage(page);
    window.location.hash = page;
    if (scrollToBilling) {
      window.setTimeout(() => {
        document.getElementById('billing-panel')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAdminSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.email === BOOTSTRAPPED_ADMIN_EMAIL && cred.user.emailVerified) {
        showToast('Signed in as Admin');
        setAdminModalOpen(false);
      } else {
        const adminSnap = await getDoc(doc(db, 'admins', cred.user.uid));
        if (adminSnap.exists()) {
          showToast('Signed in as Admin');
          setAdminModalOpen(false);
        } else {
          showToast('Signed in (Standard View — Admin access required)');
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to complete sign-in.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminSignOut = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
      setBills([]);
      setBillHistoryOpen(false);
      setAdminModalOpen(false);
      showToast('Signed out of Admin session');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAddToCart = (item: MenuItem, qty: number) => {
    if (!isAdmin) {
      setAdminModalOpen(true);
      return;
    }
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: Math.min(MAX_QTY, c.qty + qty) } : c
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty, session: item.session }];
    });
    showToast(`Added ${qty}x ${item.name} to bill`);
  };

  const handleRemoveFromCart = (itemId: string) => {
    if (!isAdmin) {
      setAdminModalOpen(true);
      return;
    }
    setCart((prev) => prev.filter((c) => c.id !== itemId));
  };

  const handleClearCart = () => {
    if (!isAdmin) {
      setAdminModalOpen(true);
      return;
    }
    setCart([]);
    showToast('Bill cleared');
  };

  const handleAddNewDish = async (dish: {
    name: string;
    description: string;
    price: number;
    veg: boolean;
    session: MealSession;
  }): Promise<boolean> => {
    if (!user || !isAdmin) {
      setAdminModalOpen(true);
      return false;
    }
    setSubmittingDish(true);
    const config = MEAL_CONFIGS[dish.session];
    const image = dish.veg ? config.vegFallbackImage : config.nonVegFallbackImage;
    const newId = `${dish.session}_${Date.now()}`;
    const payload = {
      name: dish.name.slice(0, 120),
      description: dish.description.slice(0, 240),
      price: Number(dish.price),
      veg: dish.veg,
      session: dish.session,
      image: image.slice(0, 1000),
      createdBy: user.uid,
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'menuItems', newId), payload);
      setCustomDishes((prev) => [
        ...prev,
        {
          id: newId,
          name: payload.name,
          description: payload.description,
          price: payload.price,
          veg: payload.veg,
          session: payload.session,
          image: payload.image,
        },
      ]);
      showToast(`${payload.name} added to ${config.navLabel} Menu`);
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `menuItems/${newId}`);
    } finally {
      setSubmittingDish(false);
    }
  };

  const handleRemoveDish = async (item: MenuItem) => {
    if (!user || !isAdmin) {
      setAdminModalOpen(true);
      return;
    }

    const isDefault = INITIAL_MENU_ITEMS[item.session].some((d) => d.id === item.id);

    try {
      if (isDefault) {
        await setDoc(doc(db, 'menuOverrides', item.id), {
          hidden: true,
          session: item.session,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
        setHiddenDefaultIds((prev) => ({ ...prev, [item.id]: true }));
      } else {
        await deleteDoc(doc(db, 'menuItems', item.id));
        setCustomDishes((prev) => prev.filter((d) => d.id !== item.id));
      }
      setCart((prev) => prev.filter((c) => c.id !== item.id));
      showToast(`Removed ${item.name} from menu`);
    } catch (error) {
      handleFirestoreError(
        error,
        isDefault ? OperationType.WRITE : OperationType.DELETE,
        `${isDefault ? 'menuOverrides' : 'menuItems'}/${item.id}`
      );
    }
  };

  const handleRestoreDefaults = async (session: MealSession) => {
    if (!user || !isAdmin) {
      setAdminModalOpen(true);
      return;
    }
    const defaultIdsToRestore = INITIAL_MENU_ITEMS[session]
      .filter((d) => hiddenDefaultIds[d.id])
      .map((d) => d.id);

    try {
      await Promise.all(
        defaultIdsToRestore.map((id) => deleteDoc(doc(db, 'menuOverrides', id)))
      );
      setHiddenDefaultIds((prev) => {
        const next = { ...prev };
        defaultIdsToRestore.forEach((id) => {
          delete next[id];
        });
        return next;
      });
      showToast(`Restored default ${MEAL_CONFIGS[session].navLabel} dishes`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'menuOverrides');
    }
  };

  const handleGenerateBill = async (billNumber: string): Promise<boolean> => {
    if (!user || !isAdmin) {
      setAdminModalOpen(true);
      return false;
    }
    if (cart.length === 0) return false;

    setSubmittingBill(true);
    const boundedItems = cart.slice(0, 50).map((c) => ({
      id: c.id.slice(0, 128),
      name: c.name.slice(0, 120),
      price: Number(c.price),
      qty: Math.min(MAX_QTY, Math.max(1, Number(c.qty))),
      ...(c.session ? { session: c.session } : {}),
    }));

    const subtotal = boundedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const gstAmount = Number((subtotal * 0.05).toFixed(2));
    const totalAmount = Number((subtotal + gstAmount).toFixed(2));
    const itemCount = boundedItems.reduce((sum, item) => sum + item.qty, 0);
    const billId = `bill_${Date.now()}`;

    try {
      await setDoc(doc(db, 'bills', billId), {
        billNumber: billNumber.slice(0, 40),
        subtotal,
        gstAmount,
        totalAmount,
        itemCount,
        items: boundedItems,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
      });
      setCart([]);
      showToast('Bill settled & saved — ready for next order');
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `bills/${billId}`);
    } finally {
      setSubmittingBill(false);
    }
  };

  const handleDeleteBill = async (billId: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'bills', billId));
      setBills((prev) => prev.filter((b) => b.id !== billId));
      showToast('Bill record deleted');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `bills/${billId}`);
    }
  };

  const sessionMenuMap = useMemo(() => {
    const buildForSession = (session: MealSession): MenuItem[] => {
      const defaults = INITIAL_MENU_ITEMS[session].filter((item) => !hiddenDefaultIds[item.id]);
      const customs = customDishes.filter((item) => item.session === session);
      return [...defaults, ...customs];
    };
    return {
      breakfast: buildForSession('breakfast'),
      lunch: buildForSession('lunch'),
      dinner: buildForSession('dinner'),
    };
  }, [customDishes, hiddenDefaultIds]);

  const hiddenCountBySession = useMemo(
    () => ({
      breakfast: INITIAL_MENU_ITEMS.breakfast.some((d) => hiddenDefaultIds[d.id]),
      lunch: INITIAL_MENU_ITEMS.lunch.some((d) => hiddenDefaultIds[d.id]),
      dinner: INITIAL_MENU_ITEMS.dinner.some((d) => hiddenDefaultIds[d.id]),
    }),
    [hiddenDefaultIds]
  );

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8F6] text-[#14241D]">
      <Header
        activePage={activePage}
        cartCount={totalCartCount}
        isAdmin={isAdmin}
        isSignedIn={Boolean(user)}
        onNavigate={handleNavigate}
        onOpenAdminModal={() => setAdminModalOpen(true)}
      />

      {activePage === 'home' ? (
        <HomeView onNavigate={(page) => handleNavigate(page)} />
      ) : (
        <MenuSessionView
          session={activePage}
          items={sessionMenuMap[activePage]}
          hasHiddenDefaults={hiddenCountBySession[activePage]}
          cart={cart}
          isAdmin={isAdmin}
          menuLoading={menuLoading}
          submittingDish={submittingDish}
          submittingBill={submittingBill}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onAddNewDish={handleAddNewDish}
          onRemoveDish={handleRemoveDish}
          onRestoreDefaults={handleRestoreDefaults}
          onGenerateBill={handleGenerateBill}
          onOpenAdminModal={() => setAdminModalOpen(true)}
          onOpenBillHistory={() => {
            setBillHistoryOpen(true);
            void loadBills();
          }}
        />
      )}

      <Footer onNavigate={(page) => handleNavigate(page)} />

      <AdminLoginModal
        isOpen={adminModalOpen}
        user={user}
        isAdmin={isAdmin}
        authLoading={authLoading}
        authError={authError}
        onClose={() => setAdminModalOpen(false)}
        onSignIn={() => void handleAdminSignIn()}
        onSignOut={() => void handleAdminSignOut()}
      />

      <BillHistoryModal
        isOpen={billHistoryOpen}
        bills={bills}
        loading={billsLoading}
        onClose={() => setBillHistoryOpen(false)}
        onDeleteBill={(id) => void handleDeleteBill(id)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-2.5 rounded-full bg-[#14241D] text-[#F5F8F6] font-label text-[13px] font-semibold shadow-md whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

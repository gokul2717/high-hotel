import { FormEvent, useEffect, useState } from 'react';
import {
  CheckSquare,
  FileText,
  History,
  Lock,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { MEAL_CONFIGS } from '../data/menuData';
import { CartItem, MealSession, MenuItem } from '../types/menu';
import { DishImage } from './DishImage';

interface MenuSessionViewProps {
  session: MealSession;
  items: MenuItem[];
  hasHiddenDefaults: boolean;
  cart: CartItem[];
  isAdmin: boolean;
  menuLoading: boolean;
  submittingDish: boolean;
  submittingBill: boolean;
  onAddToCart: (item: MenuItem, qty: number) => void;
  onRemoveFromCart: (itemId: string) => void;
  onClearCart: () => void;
  onAddNewDish: (dish: {
    name: string;
    description: string;
    price: number;
    veg: boolean;
    session: MealSession;
  }) => Promise<boolean>;
  onRemoveDish: (item: MenuItem) => Promise<void>;
  onRestoreDefaults: (session: MealSession) => Promise<void>;
  onGenerateBill: (billNumber: string) => Promise<boolean>;
  onOpenAdminModal: () => void;
  onOpenBillHistory: () => void;
}

const MAX_QTY = 10;

function formatINR(val: number): string {
  return `₹${val.toFixed(2)}`;
}

export function MenuSessionView({
  session,
  items,
  hasHiddenDefaults,
  cart,
  isAdmin,
  menuLoading,
  submittingDish,
  submittingBill,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onAddNewDish,
  onRemoveDish,
  onRestoreDefaults,
  onGenerateBill,
  onOpenAdminModal,
  onOpenBillHistory,
}: MenuSessionViewProps) {
  const config = MEAL_CONFIGS[session];

  const [cardCounts, setCardCounts] = useState<Record<string, number>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutTimestamp, setCheckoutTimestamp] = useState('');
  const [billNumber, setBillNumber] = useState('');
  const [addDishOpen, setAddDishOpen] = useState(false);

  const [newDishName, setNewDishName] = useState('');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishVeg, setNewDishVeg] = useState<'true' | 'false'>('true');

  useEffect(() => {
    setCardCounts((prev) => {
      const next = { ...prev };
      items.forEach((item) => {
        if (!next[item.id]) next[item.id] = 1;
      });
      return next;
    });
  }, [items]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCheckoutOpen(false);
        setAddDishOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const getQty = (id: string) => cardCounts[id] ?? 1;

  const updateCardQty = (id: string, delta: number) => {
    setCardCounts((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(MAX_QTY, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;

  const handleOpenCheckout = () => {
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }
    if (cart.length === 0) return;
    const now = new Date();
    setCheckoutTimestamp(now.toLocaleString('en-IN'));
    setBillNumber(`SR-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`);
    setCheckoutOpen(true);
  };

  const handleConfirmBill = async () => {
    const ok = await onGenerateBill(billNumber);
    if (ok) {
      setCheckoutOpen(false);
    }
  };

  const handleOpenAddDish = () => {
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }
    setAddDishOpen(true);
  };

  const handleSubmitNewDish = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = newDishName.trim();
    const trimmedDesc = newDishDesc.trim();
    const parsedPrice = parseFloat(newDishPrice);
    if (!trimmedName || !trimmedDesc || Number.isNaN(parsedPrice) || parsedPrice <= 0) return;

    const ok = await onAddNewDish({
      name: trimmedName,
      description: trimmedDesc,
      price: parsedPrice,
      veg: newDishVeg === 'true',
      session,
    });

    if (ok) {
      setNewDishName('');
      setNewDishDesc('');
      setNewDishPrice('');
      setNewDishVeg('true');
      setAddDishOpen(false);
    }
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-6 py-8 pb-24">
      <div className="flex flex-col lg:flex-row items-start gap-8">
        {/* Left: Menu Grid */}
        <section className="no-print flex-1 w-full flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D8E4DD] pb-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-[32px] leading-[40px] md:text-[42px] md:leading-[48px] tracking-[-0.5px] font-bold text-[#14241D]">
                {config.title}
              </h1>
              <p className="font-body text-[14px] leading-5 text-[#52665C]">
                {config.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-label text-[13px] leading-4 font-semibold text-[#1B5E43] tabular-nums">
                {items.length} {config.countSuffix}
              </span>

              {isAdmin && hasHiddenDefaults && (
                <button
                  type="button"
                  onClick={() => void onRestoreDefaults(session)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#D8E4DD] bg-white text-[#14241D] font-label text-[13px] font-semibold hover:bg-[#E9F0EC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restore Defaults</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleOpenAddDish}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1B5E43] text-white font-label text-[14px] leading-5 font-semibold hover:bg-[#12402D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E43]"
              >
                {isAdmin ? (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Add New Dish</span>
              </button>
            </div>
          </div>

          {menuLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-44 bg-white border border-[#D8E4DD] rounded-xl p-4 animate-pulse"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white border border-[#D8E4DD] rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="font-body text-[15px] text-[#52665C]">
                No dishes are currently active in the {config.navLabel} menu.
              </p>
              {isAdmin && hasHiddenDefaults && (
                <button
                  type="button"
                  onClick={() => void onRestoreDefaults(session)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Restore Default Dishes</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#D8E4DD] rounded-xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <DishImage src={item.image} alt={item.name} className="w-16 h-16" />

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-label text-[12px] leading-4 font-semibold ${
                            item.veg ? 'text-[#1B5E43]' : 'text-[#B91C1C]'
                          }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-full ${
                              item.veg ? 'bg-[#1B5E43]' : 'bg-[#B91C1C]'
                            }`}
                            aria-hidden="true"
                          />
                          {item.veg ? 'Veg' : 'Non-Veg'}
                        </span>

                        <div className="flex items-center gap-2">
                          <span className="font-headline text-[20px] leading-[26px] font-bold text-[#1B5E43] tabular-nums">
                            ₹{item.price}
                          </span>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => void onRemoveDish(item)}
                              aria-label={`Remove ${item.name} from menu`}
                              title={`Remove ${item.name}`}
                              className="w-7 h-7 rounded flex items-center justify-center text-[#B91C1C] hover:bg-[#B91C1C]/10 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <h3 className="font-headline text-[18px] leading-snug font-bold text-[#14241D]">
                        {item.name}
                      </h3>
                      <p className="font-body text-[14px] leading-5 text-[#52665C] line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#D8E4DD]">
                    <div className="inline-flex items-center border border-[#D8E4DD] rounded bg-[#F5F8F6]">
                      <button
                        type="button"
                        onClick={() => updateCardQty(item.id, -1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                        className="px-2.5 py-1.5 text-[#14241D] hover:bg-[#E9F0EC] font-label text-[14px] font-semibold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2.5 font-label text-[13px] font-semibold text-[#14241D] tabular-nums">
                        {getQty(item.id)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCardQty(item.id, 1)}
                        aria-label={`Increase quantity for ${item.name}`}
                        className="px-2.5 py-1.5 text-[#14241D] hover:bg-[#E9F0EC] font-label text-[14px] font-semibold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (!isAdmin) {
                          onOpenAdminModal();
                          return;
                        }
                        onAddToCart(item, getQty(item.id));
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded bg-[#A34E14] text-white font-label text-[14px] leading-5 font-semibold hover:bg-[#1B5E43] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {!isAdmin && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>Add to Bill</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right: Sticky 320px Live Billing Panel */}
        <aside
          id="billing-panel"
          className="no-print w-full lg:w-[320px] shrink-0 lg:sticky lg:top-[86px] bg-white border border-[#D8E4DD] rounded-xl p-6 shadow-sm flex flex-col gap-4"
        >
          <header className="flex items-center justify-between pb-3 border-b border-[#D8E4DD]">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#1B5E43]" aria-hidden="true" />
              <h2 className="font-headline text-[26px] leading-8 font-bold text-[#14241D]">
                Live Bill
              </h2>
            </div>

            {isAdmin && cart.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="font-label text-[12px] leading-4 font-semibold text-[#B91C1C] hover:underline cursor-pointer"
              >
                Clear Cart
              </button>
            )}
          </header>

          {!isAdmin ? (
            <div className="py-4 flex flex-col gap-3 text-center items-center">
              <div className="w-10 h-10 rounded-full bg-[#E9F0EC] text-[#1B5E43] flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-body text-[14px] leading-5 text-[#52665C]">
                Sign in with an authorized Admin account to add dishes, remove items, and generate GST bills.
              </p>
              <button
                type="button"
                onClick={onOpenAdminModal}
                className="w-full py-2.5 px-4 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] transition-colors cursor-pointer"
              >
                Admin Login
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2 min-h-[120px] max-h-72 overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="font-body text-[14px] leading-5 text-[#52665C] py-8 text-center">
                    Your thali is empty — add items to start billing.
                  </p>
                ) : (
                  cart.map((c) => {
                    const lineTotal = c.price * c.qty;
                    return (
                      <div
                        key={c.id}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-[#D8E4DD]/60"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-label text-[13px] leading-4 font-semibold text-[#14241D] truncate">
                            {c.name}
                          </p>
                          <p className="font-body text-[13px] leading-4 text-[#52665C] tabular-nums">
                            Qty: {c.qty} × ₹{c.price}
                          </p>
                        </div>
                        <span className="font-label text-[13px] font-semibold text-[#14241D] tabular-nums shrink-0">
                          {formatINR(lineTotal)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveFromCart(c.id)}
                          aria-label={`Remove ${c.name}`}
                          className="text-[#B91C1C] hover:opacity-75 px-1.5 font-label text-[16px] font-semibold cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="pt-4 border-t border-[#D8E4DD] flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-body text-[14px] leading-5 text-[#52665C]">Subtotal</span>
                  <span className="font-label text-[14px] font-semibold text-[#14241D] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-[14px] leading-5 text-[#52665C]">GST (5%)</span>
                  <span className="font-body text-[14px] leading-5 text-[#52665C] tabular-nums">
                    {formatINR(gst)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#D8E4DD]">
                  <span className="font-headline text-[20px] leading-[26px] font-bold text-[#14241D]">
                    Grand Total
                  </span>
                  <span className="font-headline text-[26px] leading-8 font-bold text-[#1B5E43] tabular-nums">
                    {formatINR(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={handleOpenCheckout}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#1B5E43] text-white font-label text-[14px] leading-5 font-semibold hover:bg-[#12402D] transition-colors duration-150 disabled:bg-[#E9F0EC] disabled:text-[#52665C] disabled:border disabled:border-[#D8E4DD] disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckSquare className="w-4 h-4" aria-hidden="true" />
                <span>Checkout &amp; Print Bill</span>
              </button>

              <button
                type="button"
                onClick={onOpenBillHistory}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-[#D8E4DD] bg-[#F5F8F6] text-[#14241D] font-label text-[13px] font-semibold hover:bg-[#E9F0EC] transition-colors duration-150 cursor-pointer"
              >
                <History className="w-4 h-4 text-[#1B5E43]" aria-hidden="true" />
                <span>Saved Bills Ledger</span>
              </button>
            </>
          )}
        </aside>
      </div>

      {/* Printable Bill Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14241D]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCheckoutOpen(false);
          }}
        >
          <div className="bg-white border border-[#D8E4DD] rounded-xl max-w-md w-full p-6 flex flex-col gap-4 shadow-lg">
            <header className="flex items-center justify-between pb-3 border-b border-[#D8E4DD]">
              <div>
                <h2
                  id="checkout-modal-title"
                  className="font-headline text-[26px] leading-8 font-bold text-[#14241D]"
                >
                  Spice Route Bill Receipt
                </h2>
                <p className="font-body text-[13px] text-[#52665C] tabular-nums">
                  {billNumber} · {checkoutTimestamp}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close receipt modal"
                className="no-print w-8 h-8 rounded flex items-center justify-center text-[#52665C] hover:bg-[#E9F0EC] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex flex-col gap-1.5 max-h-60 overflow-y-auto">
              {cart.map((c) => (
                <div
                  key={c.id}
                  className="flex justify-between font-body text-[14px] text-[#14241D]"
                >
                  <span>
                    {c.qty}x {c.name}
                  </span>
                  <span className="tabular-nums">{formatINR(c.price * c.qty)}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D8E4DD] flex flex-col gap-1">
              <div className="flex justify-between font-body text-[14px] text-[#52665C]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between font-body text-[14px] text-[#52665C]">
                <span>GST (5%)</span>
                <span className="tabular-nums">{formatINR(gst)}</span>
              </div>
              <div className="flex justify-between font-headline text-[20px] font-bold text-[#1B5E43] pt-2 border-t border-[#D8E4DD]">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <div className="no-print flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded border border-[#D8E4DD] text-[#14241D] font-label text-[14px] font-semibold hover:bg-[#E9F0EC] cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print</span>
              </button>
              <button
                type="button"
                disabled={submittingBill}
                onClick={() => void handleConfirmBill()}
                className="flex-1 py-2.5 px-4 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submittingBill ? 'Saving Bill...' : 'Confirm & Start New Bill'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Dish Modal */}
      {addDishOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#14241D]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-dish-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddDishOpen(false);
          }}
        >
          <form
            onSubmit={(e) => void handleSubmitNewDish(e)}
            className="bg-white border border-[#D8E4DD] rounded-xl max-w-md w-full p-6 flex flex-col gap-4 shadow-lg"
          >
            <header className="flex items-center justify-between pb-3 border-b border-[#D8E4DD]">
              <h2
                id="add-dish-modal-title"
                className="font-headline text-[26px] leading-8 font-bold text-[#14241D]"
              >
                {config.modalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setAddDishOpen(false)}
                aria-label="Close add dish modal"
                className="w-8 h-8 rounded flex items-center justify-center text-[#52665C] hover:bg-[#E9F0EC] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold text-[#14241D]">
                  Dish Name
                </span>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder={config.namePlaceholder}
                  className="rounded border border-[#D8E4DD] bg-[#F5F8F6] px-3 py-2 font-body text-[14px] text-[#14241D] focus:outline-none focus:border-[#1B5E43] focus:ring-1 focus:ring-[#1B5E43]"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold text-[#14241D]">
                  Description
                </span>
                <input
                  type="text"
                  required
                  maxLength={240}
                  value={newDishDesc}
                  onChange={(e) => setNewDishDesc(e.target.value)}
                  placeholder={config.descPlaceholder}
                  className="rounded border border-[#D8E4DD] bg-[#F5F8F6] px-3 py-2 font-body text-[14px] text-[#14241D] focus:outline-none focus:border-[#1B5E43] focus:ring-1 focus:ring-[#1B5E43]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-[#14241D]">
                    Price (₹)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    required
                    value={newDishPrice}
                    onChange={(e) => setNewDishPrice(e.target.value)}
                    placeholder={config.pricePlaceholder}
                    className="rounded border border-[#D8E4DD] bg-[#F5F8F6] px-3 py-2 font-body text-[14px] text-[#14241D] tabular-nums focus:outline-none focus:border-[#1B5E43] focus:ring-1 focus:ring-[#1B5E43]"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-[#14241D]">
                    Category
                  </span>
                  <select
                    value={newDishVeg}
                    onChange={(e) => setNewDishVeg(e.target.value as 'true' | 'false')}
                    className="rounded border border-[#D8E4DD] bg-[#F5F8F6] px-3 py-2 font-body text-[14px] text-[#14241D] focus:outline-none focus:border-[#1B5E43] focus:ring-1 focus:ring-[#1B5E43]"
                  >
                    <option value="true">Veg</option>
                    <option value="false">Non-Veg</option>
                  </select>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingDish}
              className="w-full py-2.5 rounded bg-[#1B5E43] text-white font-label text-[14px] font-semibold hover:bg-[#12402D] transition-colors duration-150 disabled:opacity-60 cursor-pointer"
            >
              {submittingDish ? 'Saving Dish...' : 'Save Dish to Menu'}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

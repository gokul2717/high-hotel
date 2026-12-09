import { FileText, Printer, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { CartItem } from '../types/menu';

export interface BillRecord {
  id: string;
  billNumber: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  itemCount: number;
  items: CartItem[];
  createdAtText: string;
}

interface BillHistoryModalProps {
  isOpen: boolean;
  bills: BillRecord[];
  loading: boolean;
  onClose: () => void;
  onDeleteBill: (billId: string) => void;
}

function formatINR(val: number): string {
  return `₹${val.toFixed(2)}`;
}

export function BillHistoryModal({
  isOpen,
  bills,
  loading,
  onClose,
  onDeleteBill,
}: BillHistoryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#14241D]/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bill-history-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#D8E4DD] rounded-xl max-w-2xl w-full p-6 flex flex-col gap-4 shadow-lg max-h-[85vh]">
        <header className="flex items-center justify-between pb-3 border-b border-[#D8E4DD]">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#1B5E43]" aria-hidden="true" />
            <h2 id="bill-history-title" className="font-headline text-[26px] leading-8 font-bold text-[#14241D]">
              Generated Bills Ledger
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bill history modal"
            className="w-8 h-8 rounded flex items-center justify-center text-[#52665C] hover:bg-[#E9F0EC] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
          {loading ? (
            <p className="font-body text-[14px] text-[#52665C] py-8 text-center">
              Loading saved bills...
            </p>
          ) : bills.length === 0 ? (
            <p className="font-body text-[14px] text-[#52665C] py-8 text-center">
              No bills generated yet. Finalize a bill from the Live Bill panel to record it here.
            </p>
          ) : (
            bills.map((bill) => (
              <div
                key={bill.id}
                className="border border-[#D8E4DD] rounded-lg p-4 bg-[#F5F8F6] flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D8E4DD]">
                  <div>
                    <span className="font-label text-[14px] font-semibold text-[#14241D]">
                      {bill.billNumber}
                    </span>
                    <span className="font-body text-[12px] text-[#52665C] ml-2">
                      · {bill.createdAtText}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-headline text-[20px] font-bold text-[#1B5E43] tabular-nums">
                      {formatINR(bill.totalAmount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      aria-label={`Print ${bill.billNumber}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#D8E4DD] bg-white text-[#14241D] font-label text-[12px] font-semibold hover:bg-[#E9F0EC] cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Print</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteBill(bill.id)}
                      aria-label={`Delete ${bill.billNumber}`}
                      className="inline-flex items-center justify-center w-7 h-7 rounded text-[#B91C1C] hover:bg-[#B91C1C]/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  {bill.items.map((item, idx) => (
                    <div
                      key={`${bill.id}-${item.id}-${idx}`}
                      className="flex justify-between font-body text-[13px] text-[#52665C]"
                    >
                      <span>
                        {item.qty}x {item.name}
                      </span>
                      <span className="tabular-nums">{formatINR(item.price * item.qty)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between font-body text-[12px] text-[#52665C] pt-1 border-t border-[#D8E4DD]/60">
                    <span>Subtotal {formatINR(bill.subtotal)} · GST (5%) {formatINR(bill.gstAmount)}</span>
                    <span className="tabular-nums">{bill.itemCount} items</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

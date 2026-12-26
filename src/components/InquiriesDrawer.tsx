import { useEffect, useState } from 'react';
import { Check, Loader2, RotateCcw, Trash2, X } from 'lucide-react';
import {
  deleteInquiry,
  fetchInquiries,
  updateInquiryStatus,
  type InquiryRecord,
  type InquiryStatus,
} from '../lib/store';

interface InquiriesDrawerProps {
  open: boolean;
  onClose: () => void;
  onNotify: (kind: 'success' | 'error', message: string) => void;
}

export function InquiriesDrawer({ open, onClose, onNotify }: InquiriesDrawerProps) {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError('');
    fetchInquiries()
      .then((rows) => setInquiries(rows))
      .catch(() => {
        setError('Could not load inquiries. Ensure you are signed in with the brand owner account.');
      })
      .finally(() => setLoading(false));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered =
    filter === 'all' ? inquiries : inquiries.filter((i) => i.status === filter);

  const handleToggleStatus = async (item: InquiryRecord) => {
    const next: InquiryStatus = item.status === 'new' ? 'reviewed' : 'new';
    setBusyId(item.id);
    try {
      await updateInquiryStatus(item.id, next);
      setInquiries((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, status: next } : row)),
      );
      onNotify('success', next === 'reviewed' ? 'Marked as reviewed.' : 'Moved back to new.');
    } catch {
      onNotify('error', 'Could not update inquiry status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((row) => row.id !== id));
      onNotify('success', 'Inquiry deleted.');
    } catch {
      onNotify('error', 'Could not delete inquiry.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0B0D]/80 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale and Feedback Inquiries"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-[#141418] border-l border-[#26262E] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[#26262E] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F5F5F2] tracking-tight">
              Inquiries Inbox
            </h2>
            <p className="text-xs text-[#A8A8B3] mt-0.5">
              Private wholesale requests and customer feedback
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#A8A8B3] hover:text-[#F5F5F2] hover:bg-[#1C1C22] cursor-pointer"
            aria-label="Close inquiries drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-[#26262E] flex items-center gap-2">
          {(['all', 'new', 'reviewed'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors cursor-pointer ${
                filter === tab
                  ? 'bg-[#F6C90E] text-[#0B0B0D]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              {tab}
            </button>
          ))}
          <span className="ml-auto text-xs font-mono tabular-nums text-[#A8A8B3]">
            {filtered.length} shown
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading && (
            <div className="py-12 flex flex-col items-center gap-3 text-sm text-[#A8A8B3]">
              <Loader2 className="w-5 h-5 animate-spin text-[#F6C90E]" />
              Loading inquiries...
            </div>
          )}

          {!loading && error && (
            <div className="p-4 rounded-xl bg-[#E03A2D]/12 border border-[#E03A2D]/35 text-sm text-[#F5F5F2]">
              {error}
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-[#A8A8B3]">
              No inquiries found in this view yet.
            </div>
          )}

          {!loading &&
            !error &&
            filtered.map((item) => (
              <article
                key={item.id}
                className="bg-[#0B0B0D] border border-[#26262E] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#F5F5F2]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#A8A8B3]">
                      {item.type} · {item.flavourInterest} ·{' '}
                      {item.status === 'new' ? 'New' : 'Reviewed'}
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#A8A8B3]">
                    {item.createdAt?.toDate
                      ? item.createdAt.toDate().toLocaleDateString()
                      : 'Just now'}
                  </span>
                </div>

                <div className="text-xs text-[#A8A8B3] space-y-1">
                  <p>{item.email}</p>
                  {(item.phone || item.companyOrCity) && (
                    <p>
                      {[item.phone, item.companyOrCity].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>

                <p className="text-sm text-[#F5F5F2]/90 leading-relaxed whitespace-pre-wrap pt-2 border-t border-[#26262E]">
                  {item.message}
                </p>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => void handleToggleStatus(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F2] bg-[#141418] border border-[#26262E] hover:border-[#F6C90E] rounded-md transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {item.status === 'new' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#49B63E]" />
                        Mark Reviewed
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reopen
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => void handleDelete(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E03A2D] bg-[#141418] border border-[#26262E] hover:border-[#E03A2D] rounded-md transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </article>
            ))}
        </div>
      </div>
    </div>
  );
}

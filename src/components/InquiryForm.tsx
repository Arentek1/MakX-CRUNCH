import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  submitInquiry,
  type FlavourInterest,
  type InquiryType,
} from '../lib/store';

interface InquiryFormProps {
  onSuccess?: (message: string) => void;
}

const INQUIRY_TYPES: { id: InquiryType; label: string }[] = [
  { id: 'wholesale', label: 'Wholesale / Distribution' },
  { id: 'feedback', label: 'Customer Feedback' },
  { id: 'general', label: 'General Inquiry' },
];

const FLAVOUR_OPTIONS: { id: FlavourInterest; label: string }[] = [
  { id: 'all', label: 'All Three Flavours' },
  { id: 'hot-shot', label: 'Hot Shot (Fiery Peri Peri)' },
  { id: 'creamy-storm', label: 'Creamy Storm (Cream & Onion)' },
  { id: 'cheese-blast', label: 'Cheese Blast' },
  { id: 'none', label: 'Not Specific' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryForm({ onSuccess }: InquiryFormProps) {
  const [type, setType] = useState<InquiryType>('wholesale');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrCity, setCompanyOrCity] = useState('');
  const [flavourInterest, setFlavourInterest] = useState<FlavourInterest>('all');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length > 30) {
      next.phone = 'Phone number must be 30 characters or fewer.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitInquiry({
        type,
        name,
        email,
        phone,
        companyOrCity,
        flavourInterest,
        message,
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setCompanyOrCity('');
      setMessage('');
      setFlavourInterest('all');
      onSuccess?.('Your message has been sent to the MakX CRUNCH team.');
    } catch {
      setSubmitError('Could not send your inquiry right now. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#141418] border border-[#26262E] rounded-xl p-8 sm:p-10 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#49B63E]/15 text-[#49B63E] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F2]">
          Message Received
        </h3>
        <p className="text-sm text-[#A8A8B3] max-w-md mx-auto leading-relaxed">
          Thanks for reaching out to MakX CRUNCH. Your inquiry is saved securely and our team will review it shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#F5F5F2] border border-[#26262E] hover:border-[#F6C90E] rounded-lg transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#141418] border border-[#26262E] rounded-xl p-6 sm:p-8 space-y-6"
    >
      {/* Inquiry Type Segmented Control */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-[#F5F5F2]">
          What are you reaching out about?
        </label>
        <div className="flex flex-wrap gap-2 p-1 bg-[#0B0B0D] border border-[#26262E] rounded-lg">
          {INQUIRY_TYPES.map((item) => {
            const active = type === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setType(item.id)}
                className={`flex-1 min-w-[140px] px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#F6C90E] text-[#0B0B0D]'
                    : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="inq-name" className="block text-sm font-medium text-[#F5F5F2]">
            Full Name *
          </label>
          <input
            id="inq-name"
            type="text"
            value={name}
            maxLength={100}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: '' }));
            }}
            placeholder="Your name"
            className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
          />
          {errors.name && <p className="text-xs text-[#E03A2D]">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-email" className="block text-sm font-medium text-[#F5F5F2]">
            Email Address *
          </label>
          <input
            id="inq-email"
            type="email"
            value={email}
            maxLength={160}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
            }}
            placeholder="you@example.com"
            className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
          />
          {errors.email && <p className="text-xs text-[#E03A2D]">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-phone" className="block text-sm font-medium text-[#F5F5F2]">
            Phone or WhatsApp <span className="text-[#A8A8B3] font-normal">(optional)</span>
          </label>
          <input
            id="inq-phone"
            type="tel"
            value={phone}
            maxLength={30}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
          />
          {errors.phone && <p className="text-xs text-[#E03A2D]">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-company" className="block text-sm font-medium text-[#F5F5F2]">
            {type === 'wholesale' ? 'Store / Company & City' : 'City'}{' '}
            <span className="text-[#A8A8B3] font-normal">(optional)</span>
          </label>
          <input
            id="inq-company"
            type="text"
            value={companyOrCity}
            maxLength={120}
            onChange={(e) => setCompanyOrCity(e.target.value)}
            placeholder={type === 'wholesale' ? 'e.g., FreshMart, Delhi' : 'e.g., Mumbai'}
            className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="inq-flavour" className="block text-sm font-medium text-[#F5F5F2]">
          Flavour Interest
        </label>
        <select
          id="inq-flavour"
          value={flavourInterest}
          onChange={(e) => setFlavourInterest(e.target.value as FlavourInterest)}
          className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] focus:border-[#F6C90E] focus:outline-none"
        >
          {FLAVOUR_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id} className="bg-[#141418]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="inq-message" className="block text-sm font-medium text-[#F5F5F2]">
          Message *
        </label>
        <textarea
          id="inq-message"
          rows={4}
          value={message}
          maxLength={1500}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: '' }));
          }}
          placeholder={
            type === 'wholesale'
              ? 'Tell us about your store, distribution region, or estimated monthly interest.'
              : 'Share your thoughts on MakX CRUNCH flavours, crunch, or story.'
          }
          className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none resize-y"
        />
        <div className="flex items-center justify-between gap-4">
          {errors.message ? (
            <p className="text-xs text-[#E03A2D]">{errors.message}</p>
          ) : (
            <span className="text-xs text-[#A8A8B3]/70">Minimum 10 characters</span>
          )}
          <span className="text-xs font-mono tabular-nums text-[#A8A8B3]/70">
            {message.length}/1500
          </span>
        </div>
      </div>

      {submitError && (
        <div className="p-3.5 rounded-lg bg-[#E03A2D]/12 border border-[#E03A2D]/35 text-sm text-[#F5F5F2]">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}

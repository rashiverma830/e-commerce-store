import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  Copy,
  Check,
  Send,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  MessageSquare,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

const INQUIRY_STORAGE_KEY = 'luxe_contact_inquiries';

const INQUIRY_TOPICS = [
  { id: 'order', label: 'Order & Shipping' },
  { id: 'styling', label: 'Private Styling' },
  { id: 'returns', label: 'Returns & Exchange' },
  { id: 'vip', label: 'Press & VIP' }
];

const REPLY_CHANNELS = [
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone Call' },
  { id: 'whatsapp', label: 'WhatsApp' }
];

const BOUTIQUES = [
  {
    id: 'ny',
    city: 'New York',
    district: 'SoHo Flagship Atelier',
    address: '142 Mercer Street, Suite 4B, New York, NY 10012',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM EST',
    suite: 'Private 3D Fitting Suite & Bespoke Alterations'
  },
  {
    id: 'paris',
    city: 'Paris',
    district: 'Le Marais Salon',
    address: '28 Rue des Francs-Bourgeois, 75003 Paris, France',
    hours: 'Tue – Sat · 11:00 AM – 7:30 PM CET',
    suite: 'Haute Couture Capsule Preview & Personal Stylist'
  },
  {
    id: 'milan',
    city: 'Milan',
    district: 'Quadrilatero Showroom',
    address: 'Via Gesù 14, 20121 Milano MI, Italy',
    hours: 'Mon – Fri · 10:00 AM – 6:30 PM CET',
    suite: 'Made-to-Measure Tailoring & Leather Atelier'
  }
];

const QUICK_FAQS = [
  {
    q: 'How fast does complimentary shipping arrive?',
    a: 'All orders over $150 ship complimentary with insured courier delivery in 2–4 business days.'
  },
  {
    q: 'Can I book a virtual 3D fitting before ordering?',
    a: 'Yes — open our Trial Style Studio or Create Model page anytime to preview garments and silhouettes before purchase.'
  },
  {
    q: 'What is your return & exchange window?',
    a: 'Unworn pieces with original atelier tags can be exchanged or returned within 30 days of delivery.'
  }
];

const INITIAL_FORM = {
  topic: 'Order & Shipping',
  name: '',
  email: '',
  phone: '',
  orderRef: '',
  replyVia: 'Email',
  message: ''
};

function validateField(name, value) {
  const trimmed = (value || '').trim();
  if (name === 'name') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address (e.g. alex@domain.com).';
    }
  }
  if (name === 'phone' && trimmed) {
    if (!/^[+\d\s().-]{7,20}$/.test(trimmed)) {
      return 'Please enter a valid phone number.';
    }
  }
  if (name === 'message') {
    if (!trimmed) return 'Please enter your message so our concierge can assist you.';
    if (trimmed.length < 10) return 'Please include at least 10 characters in your message.';
  }
  return '';
}

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [recentInquiries, setRecentInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem(INQUIRY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeBoutiqueId, setActiveBoutiqueId] = useState('ny');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(recentInquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentInquiries]);

  const activeBoutique = BOUTIQUES.find((b) => b.id === activeBoutiqueId) || BOUTIQUES[0];

  const handleCopy = async (text, key, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.info(text);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fieldsToCheck = ['name', 'email', 'phone', 'message'];
    const nextErrors = {};
    const nextTouched = { ...touched };

    for (const field of fieldsToCheck) {
      nextTouched[field] = true;
      const err = validateField(field, formData[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    const firstInvalid = fieldsToCheck.find((f) => nextErrors[f]);
    if (firstInvalid) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        phone: phoneRef,
        message: messageRef
      };
      refMap[firstInvalid]?.current?.focus();
      toast.error(nextErrors[firstInvalid]);
      return;
    }

    setIsSubmitting(true);

    // Pure client-side concierge submission (works seamlessly without backend)
    setTimeout(() => {
      const refCode = `LX-${Math.floor(100000 + Math.random() * 900000)}`;
      const ticket = {
        id: refCode,
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        orderRef: formData.orderRef.trim(),
        message: formData.message.trim(),
        createdAt: new Date().toLocaleString()
      };

      setSubmittedTicket(ticket);
      setRecentInquiries((prev) => [ticket, ...prev].slice(0, 5));
      setFormData(INITIAL_FORM);
      setTouched({});
      setErrors({});
      setIsSubmitting(false);
      toast.success(`Inquiry ${refCode} recorded! Our concierge will reply via ${ticket.replyVia}.`);
    }, 350);
  };

  const buildMailtoHref = (ticket) => {
    const subject = encodeURIComponent(`[${ticket.id}] ${ticket.topic} — ${ticket.name}`);
    const body = encodeURIComponent(
      `Reference: ${ticket.id}\nTopic: ${ticket.topic}\nName: ${ticket.name}\nEmail: ${ticket.email}\nPhone: ${ticket.phone || 'N/A'}\nOrder Ref: ${ticket.orderRef || 'N/A'}\nPreferred Reply: ${ticket.replyVia}\n\nMessage:\n${ticket.message}`
    );
    return `mailto:support@luxestore.com?subject=${subject}&body=${body}`;
  };

  const handleClearHistory = () => {
    setRecentInquiries([]);
    toast.info('Recent inquiry history cleared.');
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] dark:bg-[#090909] text-neutral-900 dark:text-neutral-100 pt-16 pb-28 transition-colors duration-300">
      {/* 1. Editorial Concierge Hero Banner */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 mb-12">
        <div className="relative bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-8 sm:p-12 lg:p-14 shadow-[0_12px_40px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-black/15 dark:border-white/15 pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-black/15 dark:border-white/15 pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.22em] uppercase bg-neutral-950 dark:bg-white text-white dark:text-neutral-950">
                  <Sparkles size={11} />
                  Private Client Concierge
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-emerald-700 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Concierge Active · Avg. Reply &lt; 2 hrs
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.04] text-neutral-950 dark:text-white">
                At Your Service,<br />
                <span className="italic font-light text-[#8b7355]">Worldwide.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-xl">
                Whether you need bespoke sizing advice, private styling appointments, or assistance with an existing order, our atelier specialists are ready to assist you.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/style-studio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-[11px] font-bold uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
              >
                <span>Open Style Studio</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-800 dark:text-neutral-200 hover:border-neutral-950 dark:hover:border-white transition-colors"
              >
                <span>Browse FAQ</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Split Grid: Direct Channels & Ateliers (Left) + Client Inquiry Form (Right) */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Direct Concierge Info, Boutiques & FAQs */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Contact Cards */}
            <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
                <h2 className="font-serif text-xl font-semibold text-neutral-950 dark:text-white">
                  Direct Concierge
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b7355]">
                  LuxeStore Desk
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200/70 dark:border-neutral-800">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 block">
                      Client Support Email
                    </span>
                    <a
                      href="mailto:support@luxestore.com"
                      className="text-sm font-semibold text-neutral-950 dark:text-white hover:underline truncate block"
                    >
                      support@luxestore.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('support@luxestore.com', 'email', 'Email address')}
                  className="min-h-[40px] px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                  aria-label="Copy support email address"
                >
                  {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200/70 dark:border-neutral-800">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 block">
                      Private Client Line
                    </span>
                    <a
                      href="tel:+15551234567"
                      className="text-sm font-semibold text-neutral-950 dark:text-white hover:underline block"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+1 (555) 123-4567', 'phone', 'Phone number')}
                  className="min-h-[40px] px-3 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200/70 dark:border-neutral-800">
                <div className="w-11 h-11 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 block">
                    Concierge Hours
                  </span>
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Monday – Friday, 9:00 AM – 5:00 PM EST
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Saturday VIP Styling by Appointment
                  </p>
                </div>
              </div>
            </div>

            {/* Global Flagship Boutiques Switcher */}
            <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl font-semibold text-neutral-950 dark:text-white flex items-center gap-2">
                  <MapPin size={18} className="text-[#8b7355]" />
                  <span>Flagship Ateliers</span>
                </h2>
              </div>

              <div className="flex items-center gap-2 mb-5 overflow-x-auto no-scrollbar pb-1">
                {BOUTIQUES.map((boutique) => {
                  const isActive = boutique.id === activeBoutiqueId;
                  return (
                    <button
                      key={boutique.id}
                      type="button"
                      onClick={() => setActiveBoutiqueId(boutique.id)}
                      aria-pressed={isActive}
                      className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-xs'
                          : 'bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 border-transparent hover:text-neutral-950 dark:hover:text-white'
                      }`}
                    >
                      {boutique.city}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200/70 dark:border-neutral-800 space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b7355] block">
                  {activeBoutique.district}
                </span>
                <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                  {activeBoutique.address}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {activeBoutique.hours}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 pt-2 border-t border-neutral-200/60 dark:border-neutral-800">
                  {activeBoutique.suite}
                </p>
              </div>
            </div>

            {/* Compact Client FAQ */}
            <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-neutral-950 dark:text-white mb-4">
                Quick Answers
              </h2>
              <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800">
                {QUICK_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-3 text-left py-1.5 cursor-pointer group"
                      >
                        <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-[#8b7355] transition-colors">
                          {faq.q}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`text-neutral-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-neutral-900 dark:text-white' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Client Inquiry Form (100% Frontend / Offline-Ready) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-neutral-100 dark:border-neutral-800 mb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b7355] block mb-1">
                    Instant Concierge Desk
                  </span>
                  <h2
                    id="contact-form-heading"
                    className="font-serif text-2xl sm:text-3xl font-normal text-neutral-950 dark:text-white"
                  >
                    Send an Inquiry
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[10px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 self-start sm:self-auto">
                  <MessageSquare size={12} />
                  Direct Client Ticket
                </span>
              </div>

              {submittedTicket ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-6 sm:p-8 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200 dark:border-neutral-800 space-y-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400 block">
                        Inquiry Logged Successfully
                      </span>
                      <h3 className="font-serif text-2xl text-neutral-950 dark:text-white mt-0.5">
                        Thank you, {submittedTicket.name}
                      </h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                        Your concierge ticket <strong className="text-neutral-950 dark:text-white">{submittedTicket.id}</strong> has been saved. Our team replies via <strong>{submittedTicket.replyVia}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-white dark:bg-[#121212] border border-neutral-200/70 dark:border-neutral-800 text-xs">
                    <div>
                      <span className="text-neutral-400 uppercase tracking-wider text-[10px] block">Topic</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{submittedTicket.topic}</span>
                    </div>
                    <div>
                      <span className="text-neutral-400 uppercase tracking-wider text-[10px] block">Email</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{submittedTicket.email}</span>
                    </div>
                    {submittedTicket.orderRef && (
                      <div>
                        <span className="text-neutral-400 uppercase tracking-wider text-[10px] block">Order Reference</span>
                        <span className="font-semibold text-neutral-900 dark:text-white">{submittedTicket.orderRef}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-neutral-400 uppercase tracking-wider text-[10px] block">Submitted</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">{submittedTicket.createdAt}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(submittedTicket.id, 'ticket', 'Ticket ID')}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:border-neutral-950 dark:hover:border-white transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      {copiedKey === 'ticket' ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedKey === 'ticket' ? 'Copied ID' : `Copy ${submittedTicket.id}`}</span>
                    </button>

                    <a
                      href={buildMailtoHref(submittedTicket)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:border-neutral-950 dark:hover:border-white transition-colors inline-flex items-center gap-2"
                    >
                      <Mail size={14} />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  aria-labelledby="contact-form-heading"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Inquiry Topic (2-5 mutually exclusive options as native radio group) */}
                  <fieldset>
                    <legend className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-700 dark:text-neutral-300 mb-3">
                      Select Inquiry Topic
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {INQUIRY_TOPICS.map((topic) => {
                        const checked = formData.topic === topic.label;
                        const inputId = `topic-${topic.id}`;
                        return (
                          <div key={topic.id} className="relative">
                            <input
                              type="radio"
                              id={inputId}
                              name="topic"
                              value={topic.label}
                              checked={checked}
                              onChange={(e) => handleChange('topic', e.target.value)}
                              className="peer sr-only"
                            />
                            <label
                              htmlFor={inputId}
                              className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center text-center cursor-pointer transition-all peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#8b7355] ${
                                checked
                                  ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-sm'
                                  : 'bg-[#FBFBFA] dark:bg-[#181818] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                              }`}
                            >
                              {topic.label}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Full Name <span aria-hidden="true" className="text-[#8b7355]">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                        placeholder="e.g. Elena Vance"
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] transition-colors ${
                          touched.name && errors.name
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white'
                        }`}
                      />
                      {touched.name && errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Email Address <span aria-hidden="true" className="text-[#8b7355]">*</span>
                      </label>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                        placeholder="elena@example.com"
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] transition-colors ${
                          touched.email && errors.email
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white'
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone & Order Ref Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Phone / WhatsApp <span className="font-normal text-neutral-400">(Optional)</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        onBlur={() => handleBlur('phone')}
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={touched.phone && errors.phone ? 'contact-phone-error' : undefined}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full min-h-[48px] px-4 py-3 rounded-xl border bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] transition-colors ${
                          touched.phone && errors.phone
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white'
                        }`}
                      />
                      {touched.phone && errors.phone && (
                        <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-order"
                        className="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Order Reference <span className="font-normal text-neutral-400">(Optional)</span>
                      </label>
                      <input
                        id="contact-order"
                        name="orderRef"
                        type="text"
                        autoCorrect="off"
                        autoCapitalize="characters"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={formData.orderRef}
                        onChange={(e) => handleChange('orderRef', e.target.value)}
                        placeholder="e.g. #LX-1234"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Preferred Reply Channel */}
                  <fieldset>
                    <legend className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-2.5">
                      Preferred Reply Method
                    </legend>
                    <div className="flex flex-wrap gap-4">
                      {REPLY_CHANNELS.map((channel) => {
                        const inputId = `reply-${channel.id}`;
                        return (
                          <label
                            key={channel.id}
                            htmlFor={inputId}
                            className="inline-flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#FBFBFA] dark:bg-[#181818] cursor-pointer text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                          >
                            <input
                              type="radio"
                              id={inputId}
                              name="replyVia"
                              value={channel.label}
                              checked={formData.replyVia === channel.label}
                              onChange={(e) => handleChange('replyVia', e.target.value)}
                              className="w-4 h-4 accent-neutral-950 dark:accent-white"
                            />
                            <span>{channel.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      Your Message <span aria-hidden="true" className="text-[#8b7355]">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      maxLength={2000}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={
                        touched.message && errors.message
                          ? 'contact-message-error'
                          : 'contact-message-help'
                      }
                      placeholder="Share your sizing details, styling request, or order question..."
                      className={`w-full min-h-[140px] px-4 py-3 rounded-xl border bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] transition-colors resize-y ${
                        touched.message && errors.message
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-neutral-300 dark:border-neutral-700 focus:border-neutral-950 dark:focus:border-white'
                      }`}
                    />
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      {touched.message && errors.message ? (
                        <p id="contact-message-error" role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.message}
                        </p>
                      ) : (
                        <span id="contact-message-help" className="text-xs text-neutral-400">
                          Minimum 10 characters. Saved locally for instant reference.
                        </span>
                      )}
                      <span className="text-[11px] text-neutral-400 shrink-0">
                        {formData.message.length}/2000
                      </span>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Protected client desk · Works offline without external servers.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[48px] px-8 py-3.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2.5 hover:opacity-90 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer shadow-lg"
                    >
                      <Send size={14} />
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Recent Local Inquiries (Client-Side Persistence) */}
            {recentInquiries.length > 0 && (
              <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-neutral-950 dark:text-white">
                      Your Recent Inquiries
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Saved in this browser for your reference
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Clear</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {recentInquiries.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#FBFBFA] dark:bg-[#181818] border border-neutral-200/70 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950">
                            {item.id}
                          </span>
                          <span className="text-[11px] font-semibold text-[#8b7355]">
                            {item.topic}
                          </span>
                          <span className="text-[11px] text-neutral-400">
                            · {item.createdAt}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 truncate">
                          {item.message}
                        </p>
                      </div>

                      <a
                        href={buildMailtoHref(item)}
                        className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white hover:underline shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Email</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

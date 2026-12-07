import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  Sparkles,
  ChevronDown,
  ArrowUpRight,
  MessageSquare,
  Package,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Award,
  ChevronsUpDown
} from 'lucide-react';

const FAQ_CATEGORIES = [
  'All Topics',
  'Orders & Shipping',
  'Returns & Exchanges',
  'Sizing & 3D Studio',
  'Payments & Security',
  'Care & Authenticity'
];

const CATEGORY_ICONS = {
  'Orders & Shipping': Package,
  'Returns & Exchanges': RefreshCw,
  'Sizing & 3D Studio': Ruler,
  'Payments & Security': ShieldCheck,
  'Care & Authenticity': Award
};

const FAQ_ITEMS = [
  {
    id: 'ship-1',
    category: 'Orders & Shipping',
    question: 'What is your complimentary shipping policy and delivery timeline?',
    answer:
      'We offer complimentary insured standard shipping on all orders over $150. Domestic orders typically arrive within 3–5 business days, while expedited courier delivery (1–2 business days) can be selected at checkout.',
    link: { to: '/shop', label: 'Explore Collection' }
  },
  {
    id: 'ship-2',
    category: 'Orders & Shipping',
    question: 'Do you ship internationally and are duties included?',
    answer:
      'Yes, LuxeStore delivers to over 45 countries worldwide via DHL Express and FedEx International Priority. Estimated shipping rates and applicable regional duties or taxes are calculated transparently at checkout prior to payment.'
  },
  {
    id: 'ship-3',
    category: 'Orders & Shipping',
    question: 'How can I track my order after dispatch?',
    answer:
      'As soon as your atelier parcel leaves our fulfillment studio, you will receive an email confirmation with a live courier tracking number. You can also review recent order details anytime from your profile.',
    link: { to: '/profile', label: 'View Your Profile' }
  },
  {
    id: 'ship-4',
    category: 'Orders & Shipping',
    question: 'Can I modify my delivery address or cancel an order?',
    answer:
      'Orders enter tailored quality inspection within 1 hour of placement. If you need an urgent address change or cancellation, contact our Private Client Concierge immediately with your order reference.',
    link: { to: '/contact', label: 'Contact Concierge' }
  },
  {
    id: 'ret-1',
    category: 'Returns & Exchanges',
    question: 'What is your 30-day return policy?',
    answer:
      'We accept returns within 30 days of delivery. Returned garments, shoes, bags, and timepieces must be unworn, unwashed, unaltered, and accompanied by all original atelier tags, dust bags, and authenticity cards.',
    link: { to: '/refund-policy', label: 'Read Refund Policy' }
  },
  {
    id: 'ret-2',
    category: 'Returns & Exchanges',
    question: 'How do size exchanges work?',
    answer:
      'Complimentary size exchanges are available on all regular-priced apparel and footwear within 30 days. Reach out via our Contact page with your order reference and desired size so we can reserve your replacement piece immediately.'
  },
  {
    id: 'ret-3',
    category: 'Returns & Exchanges',
    question: 'When will I receive my refund, and are any items final sale?',
    answer:
      'Once your returned parcel passes inspection at our atelier, refunds are processed within 5–7 business days back to your original payment method. Customized pieces, intimates, and marked final-sale archive items cannot be returned.'
  },
  {
    id: 'fit-1',
    category: 'Sizing & 3D Studio',
    question: 'How do Trial Style Studio and Create Model help me choose the right fit?',
    answer:
      'Our Create Model tool lets you calibrate height, body silhouette, and exact measurements (chest, waist, hip, shoulder, and inseam) on a 360° Digital Twin, while Trial Style Studio lets you pair tops, bottoms, shoes, and accessories before buying.',
    link: { to: '/create-model', label: 'Calibrate Your 3D Model' }
  },
  {
    id: 'fit-2',
    category: 'Sizing & 3D Studio',
    question: 'How should I pick my size across different luxury designers?',
    answer:
      'Each product detail page notes the garment silhouette (structured, relaxed, or oversized) alongside fabric composition. For tailored coats and blazers, we recommend taking your true size; for relaxed linen or knitwear, check your Digital Twin proportions in Style Studio.',
    link: { to: '/style-studio', label: 'Open Style Studio' }
  },
  {
    id: 'fit-3',
    category: 'Sizing & 3D Studio',
    question: 'Do you offer bespoke tailoring or alterations?',
    answer:
      'Yes. Complimentary basic hemming and sleeve adjustments are available for full-price tailored trousers and outerwear at our New York SoHo, Paris Le Marais, and Milan flagship ateliers.'
  },
  {
    id: 'fit-4',
    category: 'Sizing & 3D Studio',
    question: 'Can I add a full curated outfit from Style Studio to my bag at once?',
    answer:
      'Yes! Inside Trial Style Studio, click "Add Styled Look" or "Shop The Look" to add every equipped piece from your curated capsule directly to your Shopping Bag.'
  },
  {
    id: 'pay-1',
    category: 'Payments & Security',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards (Visa, Mastercard, American Express) processed through encrypted Stripe checkout, along with digital wallet options where supported.'
  },
  {
    id: 'pay-2',
    category: 'Payments & Security',
    question: 'How is my personal data and payment information protected?',
    answer:
      'All checkout sessions are protected with industry-standard TLS encryption and tokenized payment processing. We never store raw card credentials on our servers.',
    link: { to: '/privacy-policy', label: 'View Privacy Policy' }
  },
  {
    id: 'pay-3',
    category: 'Payments & Security',
    question: 'Do orders include signature gift packaging?',
    answer:
      'Every LuxeStore order arrives wrapped in acid-free tissue inside our matte archival gift box with ribbon finishing—ready for gifting without extra charge.'
  },
  {
    id: 'care-1',
    category: 'Care & Authenticity',
    question: 'Are all garments, bags, and handwatches guaranteed authentic?',
    answer:
      'Every piece in our catalog—from outerwear and couture dresses to Prada handbags and sapphire-crystal timepieces—is sourced directly from partner fashion houses or authorized luxury ateliers and undergoes multi-point verification.'
  },
  {
    id: 'care-2',
    category: 'Care & Authenticity',
    question: 'How should I care for cashmere, silk, and leather pieces?',
    answer:
      'Each product page lists exact materials and care guidance. As a general rule, wool coats, pleated silk, and leather trenches require specialist dry cleaning only, while fine cashmere knits should be hand-washed cold and dried flat.'
  },
  {
    id: 'care-3',
    category: 'Care & Authenticity',
    question: 'Can I request a restock notification for a sold-out piece?',
    answer:
      'Yes. Send us the product name and your preferred size or color through the Client Concierge page and our sourcing team will notify you as soon as an archive or seasonal restock becomes available.',
    link: { to: '/contact', label: 'Request Restock Alert' }
  }
];

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [allExpanded, setAllExpanded] = useState(false);
  const accordionRootRef = useRef(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All Topics' || item.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const groupedCategories = (
    activeCategory === 'All Topics'
      ? FAQ_CATEGORIES.slice(1)
      : [activeCategory]
  )
    .map((category) => ({
      category,
      items: filteredFaqs.filter((item) => item.category === category)
    }))
    .filter((group) => group.items.length > 0);

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    setAllExpanded(nextState);
    const detailsEls = accordionRootRef.current?.querySelectorAll('details.faq-item');
    detailsEls?.forEach((el) => {
      el.open = nextState;
    });
  };

  const syncExpandedState = () => {
    const detailsEls = accordionRootRef.current?.querySelectorAll('details.faq-item');
    if (!detailsEls || detailsEls.length === 0) {
      setAllExpanded(false);
      return;
    }
    const everyOpen = Array.from(detailsEls).every((el) => el.open);
    setAllExpanded(everyOpen);
  };

  const handleResetFilters = () => {
    setActiveCategory('All Topics');
    setSearchQuery('');
    setAllExpanded(false);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] dark:bg-[#090909] text-neutral-900 dark:text-neutral-100 pt-16 pb-28 transition-colors duration-300">
      {/* 1. Editorial FAQ Hero Banner + Search */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 mb-10">
        <div className="relative bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-8 sm:p-12 lg:p-14 shadow-[0_12px_40px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-black/15 dark:border-white/15 pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-black/15 dark:border-white/15 pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.22em] uppercase bg-neutral-950 dark:bg-white text-white dark:text-neutral-950">
                  <Sparkles size={11} />
                  Client Knowledge Base
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8b7355]">
                  {FAQ_ITEMS.length} Curated Guides
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.04] text-neutral-950 dark:text-white">
                Frequently Asked<br />
                <span className="italic font-light text-[#8b7355]">Questions.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-xl">
                Everything you need to know about complimentary shipping, 30-day exchanges, 3D Digital Twin sizing, garment care, and private atelier services.
              </p>
            </div>

            {/* Semantic Search Bar */}
            <search className="w-full lg:w-[420px]">
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative"
                role="search"
              >
                <label htmlFor="faq-search" className="sr-only">
                  Search frequently asked questions
                </label>
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  id="faq-search"
                  name="q"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Search shipping, returns, 3D fitting..."
                  className="w-full min-h-[50px] pl-11 pr-11 py-3 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-[#FBFBFA] dark:bg-[#181818] text-base text-neutral-950 dark:text-white placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7355] focus:border-neutral-950 dark:focus:border-white transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/70 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </form>
            </search>
          </div>

          {/* Horizontal Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter questions by category"
            className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    setActiveCategory(category);
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      block: 'nearest',
                      inline: 'nearest'
                    });
                  }}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-xs'
                      : 'bg-[#FBFBFA] dark:bg-[#181818] text-neutral-600 dark:text-neutral-300 border-neutral-200/80 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Main Split Content: Topic Sidebar (Left) + Native Details Accordions (Right) */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Summary & Controls Card */}
            <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b7355] block">
                    Active View
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-neutral-950 dark:text-white mt-0.5">
                    {activeCategory}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Topic' : 'Topics'}
                </span>
              </div>

              {/* Topic Counts */}
              <ul className="space-y-2">
                {FAQ_CATEGORIES.slice(1).map((cat) => {
                  const Icon = CATEGORY_ICONS[cat] || Sparkles;
                  const count = FAQ_ITEMS.filter((item) => item.category === cat).length;
                  const isCurrent = activeCategory === cat;
                  return (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(isCurrent ? 'All Topics' : cat)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-semibold'
                            : 'bg-[#FBFBFA] dark:bg-[#181818] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon size={15} />
                          <span>{cat}</span>
                        </span>
                        <span className={`text-xs ${isCurrent ? 'opacity-80' : 'text-neutral-400'}`}>
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {filteredFaqs.length > 0 && (
                <button
                  type="button"
                  aria-expanded={allExpanded}
                  onClick={handleToggleAll}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-neutral-950 dark:hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ChevronsUpDown size={14} />
                  <span>{allExpanded ? 'Collapse All Answers' : 'Expand All Answers'}</span>
                </button>
              )}
            </div>

            {/* Concierge Escalation Card */}
            <div className="bg-neutral-950 dark:bg-[#161616] text-white rounded-[28px] border border-neutral-800 p-6 sm:p-8 shadow-xl space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d2b48c] block">
                Private Client Desk
              </span>
              <h3 className="font-serif text-2xl font-normal leading-snug">
                Still have a specific question?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Our stylists and concierge specialists are ready to help with sizing, custom orders, and express delivery inquiries.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-neutral-950 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-neutral-200 transition-colors"
                >
                  <MessageSquare size={14} />
                  <span>Contact Concierge</span>
                </Link>
                <Link
                  to="/style-studio"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 hover:border-white transition-colors"
                >
                  <span>Style Studio</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>

          {/* RIGHT ACCORDION LIST */}
          <div ref={accordionRootRef} className="lg:col-span-8 space-y-8">
            {groupedCategories.length === 0 ? (
              <div className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-10 text-center space-y-4">
                <p className="font-serif text-2xl text-neutral-950 dark:text-white">
                  No matching answers found
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                  Try another keyword or reset your category filter, or reach out directly to our Concierge team.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <Link
                    to="/contact"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                  >
                    <span>Ask Concierge</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              groupedCategories.map((group) => {
                const Icon = CATEGORY_ICONS[group.category] || Sparkles;
                const headingId = `faq-group-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                return (
                  <section
                    key={group.category}
                    aria-labelledby={headingId}
                    className="bg-white dark:bg-[#121212] rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
                  >
                    <div className="flex items-center justify-between pb-4 mb-2 border-b border-neutral-100 dark:border-neutral-800">
                      <h2
                        id={headingId}
                        className="font-serif text-2xl font-normal text-neutral-950 dark:text-white flex items-center gap-2.5"
                      >
                        <Icon size={18} className="text-[#8b7355]" />
                        <span>{group.category}</span>
                      </h2>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
                        {group.items.length} {group.items.length === 1 ? 'Question' : 'Questions'}
                      </span>
                    </div>

                    <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800">
                      {group.items.map((item, idx) => (
                        <details
                          key={item.id}
                          open={group.category === groupedCategories[0].category && idx === 0 && !normalizedQuery}
                          onToggle={syncExpandedState}
                          className="faq-item group py-4 first:pt-3 last:pb-1"
                        >
                          <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 cursor-pointer py-1.5 text-left text-base sm:text-[17px] font-medium text-neutral-950 dark:text-white hover:text-[#8b7355] dark:hover:text-[#d2b48c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b7355] rounded-lg transition-colors">
                            <span className="flex items-start gap-3">
                              <ChevronDown
                                size={18}
                                className="mt-0.5 text-[#8b7355] shrink-0 transition-transform duration-200 group-open:rotate-180"
                              />
                              <span>{item.question}</span>
                            </span>
                          </summary>

                          <div className="faq-answer pl-7 pt-2.5 pb-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-3">
                            <p>{item.answer}</p>
                            {item.link && (
                              <div>
                                <Link
                                  to={item.link.to}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white hover:text-[#8b7355] dark:hover:text-[#d2b48c] transition-colors"
                                >
                                  <span>{item.link.label}</span>
                                  <ArrowUpRight size={13} />
                                </Link>
                              </div>
                            )}
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FAQ;

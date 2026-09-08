import { ShieldCheck, Truck, CreditCard, RefreshCw, HeadphonesIcon } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 stroke-1" />,
    title: "PREMIUM QUALITY",
    description: "Authentic guaranteed"
  },
  {
    icon: <Truck className="w-8 h-8 stroke-1" />,
    title: "FAST DELIVERY",
    description: "Global express shipping"
  },
  {
    icon: <CreditCard className="w-8 h-8 stroke-1" />,
    title: "SECURE PAYMENT",
    description: "Encrypted checkout"
  },
  {
    icon: <RefreshCw className="w-8 h-8 stroke-1" />,
    title: "EASY RETURNS",
    description: "14-day return policy"
  },
  {
    icon: <HeadphonesIcon className="w-8 h-8 stroke-1" />,
    title: "24/7 SUPPORT",
    description: "Dedicated concierge"
  }
];

export function Features() {
  return (
    <section className="w-full bg-[#FFFFFF] border-t border-b border-[#EAEAEA] py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#EAEAEA]">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group flex flex-col items-center text-center p-8 lg:p-10 transition-all duration-400 hover:bg-[#FAFAFA] hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] cursor-default"
            >
              <div className="text-[#111111] mb-6 transform transition-transform duration-400 group-hover:-translate-y-2">
                {feature.icon}
              </div>
              <h3 className="font-serif font-semibold text-[11px] md:text-xs uppercase tracking-[0.2em] text-[#111111] mb-3 group-hover:text-[#E63946] transition-colors duration-400">
                {feature.title}
              </h3>
              <p className="font-sans font-light text-[13px] md:text-sm text-[#666666] tracking-wide leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

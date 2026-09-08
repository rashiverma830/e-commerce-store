import { Link } from 'react-router-dom';
import { XCircle } from 'lucide-react';

export function PaymentFailed() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <XCircle className="w-24 h-24 text-red-500 mb-8" />
      <h1 className="font-serif text-4xl md:text-5xl mb-4 text-center">Payment Failed</h1>
      <p className="text-slate-500 mb-8 text-center max-w-md">
        We were unable to process your payment. Please try again or use a different payment method.
      </p>
      
      <div className="flex gap-4">
        <Link 
          to="/checkout" 
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 uppercase tracking-widest text-sm hover:opacity-80 transition-opacity"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}

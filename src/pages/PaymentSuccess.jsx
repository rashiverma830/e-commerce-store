import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { CheckCircle } from 'lucide-react';

export function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { clearCart } = useCart();

  useEffect(() => {
    if (sessionId) {
      clearCart();
    }
  }, [sessionId, clearCart]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <CheckCircle className="w-24 h-24 text-green-500 mb-8" />
      <h1 className="font-serif text-4xl md:text-5xl mb-4 text-center">Payment Successful</h1>
      <p className="text-slate-500 mb-8 text-center max-w-md">
        Thank you for your order! Your payment was successful and an order confirmation email has been sent.
      </p>
      
      <div className="flex gap-4">
        <Link 
          to="/profile" 
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 uppercase tracking-widest text-sm hover:opacity-80 transition-opacity"
        >
          View Order
        </Link>
        <Link 
          to="/shop" 
          className="border border-black dark:border-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

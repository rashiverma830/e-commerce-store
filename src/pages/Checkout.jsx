import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCart } from '../hooks/useCart';
import api from '../services/api';
import { toast } from 'sonner';

export function Checkout() {
  const { user } = useAuthStore();
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Form State
  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const handleInputChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        orderItems: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          image: item.image,
          price: item.price,
          product: item._id
        })),
        shippingAddress: {
          address: shipping.address,
          city: shipping.city,
          postalCode: shipping.postalCode,
          country: 'US' // hardcoded for demo
        },
        paymentMethod: 'Stripe',
        itemsPrice: cartTotal,
        taxPrice: cartTotal * 0.08,
        shippingPrice: 0,
        totalPrice: cartTotal * 1.08
      };

      const { data: order } = await api.post('/orders', orderData);
      
      const { data: stripeSession } = await api.post('/stripe/create-checkout-session', {
        orderItems: orderData.orderItems,
        orderId: order._id,
      });

      // Redirect to Stripe Hosted Checkout
      window.location.href = stripeSession.url;
      
    } catch (error) {
      toast.error('Failed to initiate checkout. Ensure you are logged in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-16 pt-32 pb-24 min-h-screen">
      <Link to="/cart" className="hover-target inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-black dark:hover:text-white mb-12 transition-colors">
        <ArrowLeft size={16} strokeWidth={1.5} /> Return to Bag
      </Link>
      
      <div className="mb-16 flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-8">
        <h1 className="text-6xl md:text-8xl font-serif font-black uppercase tracking-tighter">Checkout</h1>
        <div className="flex items-center gap-2 text-slate-500">
          <Lock size={16} /> <span className="text-xs font-bold uppercase tracking-widest">Secure Checkout</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-7">
          <form onSubmit={handlePlaceOrder} className="space-y-12">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-8">1. Shipping Address</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" name="firstName" required onChange={handleInputChange} placeholder="First Name" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                  <input type="text" name="lastName" required onChange={handleInputChange} placeholder="Last Name" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
                <input type="text" name="address" required onChange={handleInputChange} placeholder="Address" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" name="city" required onChange={handleInputChange} placeholder="City" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                  <input type="text" name="postalCode" required onChange={handleInputChange} placeholder="Postal Code" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] mb-8">2. Payment Method</h2>
              <div className="space-y-6">
                <input type="text" placeholder="Card Number (Demo: Any Number)" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                <div className="grid grid-cols-2 gap-6">
                  <input type="text" placeholder="MM/YY" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                  <input type="text" placeholder="CVC" className="w-full rounded-none border border-black/20 dark:border-white/20 bg-transparent px-4 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="mt-12 w-full block text-center bg-black dark:bg-white text-white dark:text-black py-6 font-bold uppercase tracking-[0.2em] text-xs hover:opacity-80 transition-opacity hover-target disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
        
        <div className="lg:col-span-5 h-fit sticky top-32">
          <div className="bg-[#f4f4f5] dark:bg-[#121212] p-12">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-12 border-b border-black/10 dark:border-white/10 pb-6">Order Summary</h2>
            
            <div className="space-y-6 text-sm font-light tracking-wide border-b border-black/10 dark:border-white/10 pb-8 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between">
                   <span className="truncate pr-4">{item.quantity}x {item.name}</span>
                   <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6 text-sm font-light tracking-wide border-b border-black/10 dark:border-white/10 pb-8 mb-8 text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Total</span>
              <span className="text-4xl font-serif italic">${(cartTotal * 1.08).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

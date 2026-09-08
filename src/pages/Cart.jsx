import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCart } from '../hooks/useCart';

export function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const container = useRef();

  useGSAP(() => {
    gsap.from('.cart-item', { opacity: 0, x: -50, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
    gsap.from('.summary-box', { opacity: 0, y: 50, duration: 1, ease: 'power3.out', delay: 0.3 });
  }, { scope: container });

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
        <h2 className="text-5xl md:text-7xl font-serif font-black uppercase tracking-tighter mb-8">Your Bag is Empty</h2>
        <p className="text-slate-500 mb-12 max-w-md font-light text-lg">Curate your collection with our latest editorial pieces.</p>
        <Link to="/shop" className="hover-target border-b border-black dark:border-white pb-2 text-xs font-bold uppercase tracking-[0.2em] hover:opacity-50 transition-opacity">
          Discover The Atelier
        </Link>
      </div>
    );
  }

  return (
    <div ref={container} className="max-w-[1600px] mx-auto px-6 lg:px-16 pt-32 pb-24">
      <h1 className="text-6xl md:text-8xl font-serif font-black uppercase tracking-tighter mb-24 border-b border-black/10 dark:border-white/10 pb-8">
        Shopping Bag
      </h1>

      <div className="flex flex-col lg:flex-row gap-24">
        <div className="flex-1">
          <div className="hidden sm:grid grid-cols-12 gap-8 pb-6 border-b border-black/10 dark:border-white/10 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            <div className="col-span-6">Item</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>

          <div className="divide-y divide-black/5 dark:divide-white/5">
            {cart.map((item) => (
              <div key={item.id} className="cart-item py-12 flex flex-col sm:grid sm:grid-cols-12 gap-8 items-center">
                <div className="col-span-6 w-full flex items-center gap-8">
                  <div className="w-32 aspect-[3/4] shrink-0 bg-[#f4f4f5] dark:bg-[#121212] overflow-hidden">
                    <img src={item.img || item.image} alt={item.name || item.title} className="w-full h-full object-cover grayscale" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-2">{item.name || item.title}</h3>
                    <div className="flex gap-4 mb-4">
                      {item.selectedSize && <p className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">Size: {item.selectedSize}</p>}
                      {item.selectedColor && (
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase">Color:</p>
                          <span className="w-4 h-4 rounded-full border border-black/20 dark:border-white/20" style={{backgroundColor: item.selectedColor}}></span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-sans tracking-widest text-slate-500 mb-4">${item.price}</p>
                    <button onClick={() => removeFromCart(item.id)} className="hover-target text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                      Remove
                    </button>
                  </div>
                </div>
                
                <div className="col-span-3 w-full flex justify-between sm:justify-center items-center">
                   <span className="sm:hidden text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Quantity</span>
                   <div className="flex items-center gap-6">
                     <button onClick={() => updateQuantity(item.id, -1)} className="hover-target hover:opacity-50"><Minus size={16} strokeWidth={1.5} /></button>
                     <span className="font-serif text-xl">{item.quantity}</span>
                     <button onClick={() => updateQuantity(item.id, 1)} className="hover-target hover:opacity-50"><Plus size={16} strokeWidth={1.5} /></button>
                   </div>
                </div>

                <div className="col-span-3 w-full flex justify-between sm:justify-end items-center">
                  <span className="sm:hidden text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Total</span>
                  <p className="font-sans font-semibold tracking-widest text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[400px] summary-box">
          <div className="bg-[#f4f4f5] dark:bg-[#121212] p-12 sticky top-32">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-12 border-b border-black/10 dark:border-white/10 pb-6">Summary</h2>
            
            <div className="space-y-6 text-sm font-light tracking-wide border-b border-black/10 dark:border-white/10 pb-8 mb-8">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Taxes (Estimated)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end mb-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Total</span>
              <span className="text-4xl font-serif italic">${(cartTotal * 1.08).toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="hover-target w-full block text-center bg-black dark:bg-white text-white dark:text-black py-5 font-bold uppercase tracking-[0.2em] text-xs hover:opacity-80 transition-opacity">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

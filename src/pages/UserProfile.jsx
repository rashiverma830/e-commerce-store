import { useAuthStore } from '../store/authStore';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';
import api from '../services/api';

export function UserProfile() {
  const { user, userData, logout } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (error) {
        // Fallback for now if order API isn't built yet
        console.error("Order fetch failed, relying on empty array");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const handleLogout = () => {
    try {
      logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Error logging out');
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-16 pt-32 pb-24 min-h-[70vh]">
      <h1 className="text-5xl md:text-7xl font-serif font-black uppercase tracking-tighter mb-12">
        My Account
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-4 lg:col-span-3">
           <div className="bg-[#f4f4f5] dark:bg-[#121212] p-8 border border-black/5 dark:border-white/5">
             <h3 className="text-xl font-serif mb-4">Welcome, {userData?.name || user.email}</h3>
             <p className="text-xs tracking-widest text-slate-500 mb-8 uppercase">{user.email}</p>
             {userData?.role === 'admin' && (
               <Link to="/admin" className="block text-xs font-bold uppercase tracking-[0.2em] border-b border-black dark:border-white pb-1 mb-6 hover-target hover:opacity-50 transition-opacity w-fit text-blue-600 dark:text-blue-400">
                 Admin Dashboard
               </Link>
             )}
             <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black dark:border-white pb-1 hover-target hover:opacity-50 transition-opacity text-red-500 border-red-500">
               Sign Out
             </button>
           </div>
        </div>
        
        <div className="md:col-span-8 lg:col-span-9">
           <h2 className="text-3xl font-serif mb-8 border-b border-black/10 dark:border-white/10 pb-4">Order History</h2>
           
           {loading ? (
              <div className="py-12 text-center text-sm uppercase tracking-widest text-slate-500 animate-pulse">Loading Orders...</div>
           ) : orders.length === 0 ? (
             <div className="py-12 text-center border border-dashed border-black/20 dark:border-white/20">
               <p className="text-slate-500 italic font-serif">You haven't placed any orders yet.</p>
               <Link to="/shop" className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.2em] border-b border-black dark:border-white pb-1 hover-target transition-opacity">
                 Start Shopping
               </Link>
             </div>
           ) : (
             <div className="space-y-8">
               {orders.map(order => (
                 <div key={order.id} className="bg-[#f4f4f5] dark:bg-[#121212] p-8">
                   <div className="flex flex-wrap justify-between items-center border-b border-black/10 dark:border-white/10 pb-6 mb-6">
                     <div>
                       <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">Order ID</p>
                       <p className="font-sans text-sm">{order.id}</p>
                     </div>
                     <div>
                       <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">Date</p>
                       <p className="font-sans text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                     </div>
                     <div>
                       <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">Total</p>
                       <p className="font-sans text-sm">${order.total.toFixed(2)}</p>
                     </div>
                     <div>
                       <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-1">Status</p>
                       <p className="font-sans text-sm capitalize">{order.status}</p>
                     </div>
                   </div>
                   
                   <div className="space-y-4">
                     {order.items.map(item => (
                       <div key={item.id} className="flex gap-4">
                         <div className="w-16 h-20 bg-slate-200 shrink-0">
                           <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale" />
                         </div>
                         <div>
                           <p className="font-serif">{item.name}</p>
                           <p className="text-xs tracking-widest text-slate-500">Qty: {item.quantity}</p>
                         </div>
                       </div>
                     ))}
                   </div>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

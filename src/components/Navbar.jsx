import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, Bell, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar({ cartCount }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, text: 'Your order #1234 has shipped!', time: '2 hrs ago' },
    { id: 2, text: 'New summer collection is here.', time: '1 day ago' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 h-full">
          <Link to="/" className="flex items-center group py-0 my-auto">
            <img 
              src="/logo.png" 
              alt="LuxeStore Logo" 
              className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105 dark:invert block" 
            />
          </Link>
          <div className="hidden md:flex gap-7 items-center my-auto">
            <Link 
              to="/" 
              className={`font-['Montserrat',sans-serif] text-[17px] tracking-tight font-semibold transition-all duration-200 hover:text-black dark:hover:text-white leading-none pt-[7px] ${
                location.pathname === '/' 
                  ? 'text-black dark:text-white' 
                  : 'text-neutral-500 hover:opacity-80'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              className={`font-['Montserrat',sans-serif] text-[17px] tracking-tight font-semibold transition-all duration-200 hover:text-black dark:hover:text-white leading-none pt-[7px] ${
                location.pathname.startsWith('/shop') 
                  ? 'text-black dark:text-white' 
                  : 'text-neutral-500 hover:opacity-80'
              }`}
            >
              Shop
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative flex items-center h-10">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center absolute right-0 bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-full px-4 py-2 shadow-lg animate-in slide-in-from-right-4 duration-300 w-64 md:w-80 z-10">
                <Search size={16} className="text-slate-400 mr-2 shrink-0" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..." 
                  className="bg-transparent border-none outline-none text-sm w-full text-black dark:text-white placeholder:text-slate-400"
                  autoFocus
                />
                <button type="button" onClick={() => setIsSearchOpen(false)} className="text-slate-400 hover:text-black dark:hover:text-white ml-2 shrink-0">
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button onClick={() => setIsSearchOpen(true)} className="hidden text-slate-600 hover:text-black dark:text-slate-400 dark:hover:text-white sm:block transition-colors p-2">
                <Search size={20} />
              </button>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => {
                setIsNotificationOpen(!isNotificationOpen);
                if (isSearchOpen) setIsSearchOpen(false);
              }} 
              className="relative flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors p-2"
            >
              <Bell size={22} />
              <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white dark:ring-[#0a0a0a]"></span>
            </button>
            
            {isNotificationOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsNotificationOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#1a1a1a] border border-black/5 dark:border-white/10 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-black/5 dark:border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-black dark:text-white">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map(notif => (
                      <div key={notif.id} className="px-4 py-4 border-b border-black/5 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-[#222] transition-colors cursor-pointer last:border-0">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-1 leading-snug">{notif.text}</p>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors p-2">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0 flex h-[18px] min-w-[18px] px-1 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#0a0a0a]">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button className="md:hidden text-slate-600 dark:text-slate-400 p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}

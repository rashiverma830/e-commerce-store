import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, Heart, User, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AdvancedNavbar({ cartCount, toggleDarkMode, isDarkMode }) {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine text color based on scroll and route
  const textColor = (isHome && !scrolled) ? 'text-white' : 'text-black dark:text-white';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-black/5 dark:border-white/5 py-4' 
        : 'bg-transparent py-8'
    }`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 lg:px-16">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 hover-target group">
          <span className={`text-2xl font-serif font-black tracking-widest uppercase transition-colors duration-500 ${textColor}`}>
            Luxe
          </span>
        </Link>
        
        {/* Center: Navigation Links */}
        <div className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
          <div 
            className="relative py-4 hover-target"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <Link to="/shop" className={`text-xs font-sans font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${textColor}`}>Collections</Link>
            
            {/* Mega Menu Dropdown */}
            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white dark:bg-[#121212] border border-black/5 dark:border-white/5 shadow-2xl p-12 grid grid-cols-4 gap-12 transition-all duration-500 transform origin-top ${isMegaMenuOpen ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'}`}>
              <div className="col-span-1">
                <h3 className="font-serif italic text-xl mb-6 text-black dark:text-white border-b border-black/10 dark:border-white/10 pb-4">Womenswear</h3>
                <ul className="space-y-4 font-sans text-sm tracking-wider">
                  <li><Link to="/shop?category=dresses" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Dresses</Link></li>
                  <li><Link to="/shop?category=tops" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Tops & Shirts</Link></li>
                  <li><Link to="/shop?category=shoes" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Footwear</Link></li>
                </ul>
              </div>
              <div className="col-span-1">
                <h3 className="font-serif italic text-xl mb-6 text-black dark:text-white border-b border-black/10 dark:border-white/10 pb-4">Menswear</h3>
                <ul className="space-y-4 font-sans text-sm tracking-wider">
                  <li><Link to="/shop?category=shirts" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Tailoring</Link></li>
                  <li><Link to="/shop?category=pants" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Trousers</Link></li>
                  <li><Link to="/shop?category=accessories" className="text-slate-500 hover:text-black dark:hover:text-white transition-colors hover-target">Accessories</Link></li>
                </ul>
              </div>
              <div className="col-span-2 relative overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Featured" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <span className="text-white font-serif text-2xl uppercase tracking-widest">The Edit</span>
                </div>
              </div>
            </div>
          </div>
          <Link to="/brands" className={`text-xs font-sans font-bold uppercase tracking-[0.2em] hover-target transition-colors duration-500 ${textColor}`}>Designers</Link>
          <Link to="/about" className={`text-xs font-sans font-bold uppercase tracking-[0.2em] hover-target transition-colors duration-500 ${textColor}`}>House</Link>
        </div>

        {/* Right: Actions */}
        <div className={`flex items-center gap-8 transition-colors duration-500 ${textColor}`}>
          <button onClick={toggleDarkMode} className="hover-target">
            {isDarkMode ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>
          <button className="hidden sm:block hover-target">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <Link to="/profile" className="hidden sm:block hover-target">
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/wishlist" className="hidden sm:block hover-target">
            <Heart size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/cart" className="relative flex items-center justify-center hover-target">
            <span className="text-xs font-bold uppercase tracking-[0.2em] mr-2">Cart</span>
            <span className="text-xs font-serif italic">({cartCount})</span>
          </Link>
          <button className="lg:hidden hover-target">
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}

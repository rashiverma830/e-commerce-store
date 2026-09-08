import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block">
              <img 
                src="/logo.png" 
                alt="LuxeStore Logo" 
                className="h-8 md:h-9 w-auto object-contain dark:invert" 
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Curated luxury fashion and lifestyle products from the world's best designers.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/shop" className="hover:text-slate-900 dark:hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/categories" className="hover:text-slate-900 dark:hover:text-white transition-colors">Categories</Link></li>
              <li><Link to="/brands" className="hover:text-slate-900 dark:hover:text-white transition-colors">Brands</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/order-history" className="hover:text-slate-900 dark:hover:text-white transition-colors">Order Status</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Luxe Fashion Inc. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="text-xs text-slate-500">Privacy Policy</span>
            <span className="text-xs text-slate-500">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

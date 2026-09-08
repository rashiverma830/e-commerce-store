import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-slate-100">
      <Link to={`/product/${product.id}`} className="block aspect-[4/3] overflow-hidden bg-slate-50 relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-4">
          <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
            <h3 className="font-semibold text-slate-800 line-clamp-2 leading-tight">
              {product.title}
            </h3>
          </Link>
          <p className="font-bold text-slate-900 whitespace-nowrap">${product.price.toFixed(2)}</p>
        </div>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">
            {product.category}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white transition-all hover:bg-primary hover:shadow-lg hover:shadow-primary/30 active:scale-95"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

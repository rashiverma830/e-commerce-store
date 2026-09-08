import { Link } from 'react-router-dom';

export function StaticPage({ title, children }) {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0a] text-black dark:text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl mb-12">{title}</h1>
        <div className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-p:font-sans prose-p:text-slate-600 dark:prose-p:text-slate-400 max-w-none">
          {children}
        </div>
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
          <Link to="/" className="text-sm uppercase tracking-widest hover:text-slate-500 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

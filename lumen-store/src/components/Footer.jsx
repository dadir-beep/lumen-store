import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Facebook, Instagram, Twitter } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { toast } = useStore();
  const [email, setEmail] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast('Please enter a valid email address', 'error');
      return;
    }
    toast('Welcome to the list — 10% off code sent to your inbox!');
    setEmail('');
  };

  return (
    <footer className="mt-20 bg-stone-950 text-stone-300">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-display text-lg font-extrabold text-white">L</span>
            <span className="font-display text-xl font-extrabold text-white">LUMEN</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            Thoughtfully designed goods for modern living. Every piece is sourced, tested and loved by our team before it earns a place in the catalogue.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" onClick={(e) => { e.preventDefault(); toast('Social links are disabled in this demo', 'info'); }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-800 transition hover:bg-indigo-600" aria-label="Social link">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">Shop</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {['Audio', 'Wearables', 'Fashion', 'Accessories', 'Home', 'Tech'].map((c) => (
              <li key={c}>
                <Link to={`/shop?category=${c}`} className="transition hover:text-white">{c}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/" className="transition hover:text-white">About LUMEN</Link></li>
            <li><Link to="/shop" className="transition hover:text-white">New arrivals</Link></li>
            <li><Link to="/account" className="transition hover:text-white">Track your order</Link></li>
            <li><Link to="/wishlist" className="transition hover:text-white">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">Stay in the loop</h4>
          <p className="mt-4 text-sm text-stone-400">Get 10% off your first order and early access to drops.</p>
          <form onSubmit={subscribe} className="mt-4 flex overflow-hidden rounded-full bg-stone-900 ring-1 ring-stone-800 focus-within:ring-indigo-500">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full bg-transparent px-5 py-3 text-sm text-white outline-none placeholder:text-stone-500"
            />
            <button className="flex items-center bg-indigo-600 px-4 text-white transition hover:bg-indigo-500" aria-label="Subscribe">
              <ArrowRight size={18} />
            </button>
          </form>
          <p className="mt-3 text-xs text-stone-500">No spam, unsubscribe anytime.</p>
        </div>
      </div>

      <div className="border-t border-stone-800/60 py-6">
        <div className="container-site flex flex-col items-center justify-between gap-3 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} LUMEN Goods Co. All rights reserved.</p>
          <p>Free shipping over $150 · 30-day returns · Secure checkout</p>
        </div>
      </div>
    </footer>
  );
}

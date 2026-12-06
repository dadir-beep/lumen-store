import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, LayoutDashboard, LogOut, Menu, Package, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const navLink = ({ isActive }) =>
  `text-sm font-semibold transition-colors ${isActive ? 'text-indigo-600' : 'text-stone-600 hover:text-stone-900'}`;

export default function Navbar() {
  const { cartCount, wishlist, user, logout, toast } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setMenuOpen(false);
  };

  const badge = (n) => (
    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
      {n}
    </span>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/80 backdrop-blur-xl">
      <div className="container-site flex h-16 items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 font-display text-lg font-extrabold text-white">L</span>
          <span className="font-display text-xl font-extrabold tracking-tight">LUMEN</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-6 lg:flex">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          <NavLink to="/shop" className={navLink}>Shop</NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navLink}>
              <span className="inline-flex items-center gap-1"><LayoutDashboard size={14} /> Admin</span>
            </NavLink>
          )}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden flex-1 max-w-md items-center md:flex">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, categories…"
              className="input-field rounded-full pl-10"
            />
          </div>
        </form>

        <div className="flex items-center gap-1 md:ml-2">
          <Link to="/wishlist" className="relative rounded-full p-2.5 text-stone-600 transition hover:bg-stone-100" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && badge(wishlist.length)}
          </Link>
          <Link to="/cart" className="relative rounded-full p-2.5 text-stone-600 transition hover:bg-stone-100" aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && badge(cartCount)}
          </Link>

          <div className="relative">
            {user ? (
              <>
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white transition hover:bg-indigo-500"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {userMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenu(false)} />
                    <div className="absolute right-0 z-20 mt-2 w-48 animate-fade-in rounded-2xl bg-white p-2 shadow-lift">
                      <div className="border-b border-stone-100 px-3 py-2">
                        <p className="truncate text-sm font-bold">{user.name}</p>
                        <p className="truncate text-xs text-stone-500">{user.email}</p>
                      </div>
                      <Link to="/account" onClick={() => setUserMenu(false)} className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100">
                        <Package size={15} /> My Account
                      </Link>
                      <button
                        onClick={() => { logout(); setUserMenu(false); toast('Signed out. See you soon!', 'info'); navigate('/'); }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut size={15} /> Sign out
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <Link to="/login" state={{ from: location.pathname }} className="ml-1 hidden rounded-full bg-stone-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-600 sm:block">
                Sign in
              </Link>
            )}
          </div>

          <button onClick={() => setMenuOpen((v) => !v)} className="rounded-full p-2.5 text-stone-700 hover:bg-stone-100 lg:hidden" aria-label="Menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-stone-200 bg-white lg:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            <form onSubmit={submitSearch} className="relative mb-2 md:hidden">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products…" className="input-field rounded-full pl-10" />
            </form>
            <NavLink to="/" end onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">Home</NavLink>
            <NavLink to="/shop" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">Shop</NavLink>
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">Wishlist</NavLink>
            <NavLink to="/cart" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">Cart</NavLink>
            {user?.role === 'admin' && (
              <NavLink to="/admin" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">Admin Dashboard</NavLink>
            )}
            {user ? (
              <NavLink to="/account" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-stone-100">My Account</NavLink>
            ) : (
              <NavLink to="/login" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-stone-100">Sign in / Register</NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

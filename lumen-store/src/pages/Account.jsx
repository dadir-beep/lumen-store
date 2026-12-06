import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, LogOut, Package, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

const statusStyles = {
  Processing: 'bg-amber-100 text-amber-700',
  Shipped: 'bg-indigo-100 text-indigo-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
};

export default function Account() {
  const { user, updateProfile, logout, orders, wishlist, cartCount, toast } = useStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });

  if (!user) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-stone-400"><User size={26} /></span>
        <h1 className="font-display text-2xl font-extrabold">Please sign in</h1>
        <p className="text-sm text-stone-500">You need an account to view your dashboard.</p>
        <Link to="/login" state={{ from: '/account' }} className="btn-primary mt-2">Sign in</Link>
      </div>
    );
  }

  const myOrders = orders.filter((o) => o.email === user.email);
  const spent = myOrders.reduce((s, o) => s + o.total, 0);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
  ];

  return (
    <div className="container-site animate-fade-in py-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 font-display text-2xl font-extrabold text-white">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight">{user.name}</h1>
            <p className="text-sm text-stone-500">{user.email} · {user.role === 'admin' ? 'Administrator' : 'Member'}</p>
          </div>
        </div>
        <button
          onClick={() => { logout(); toast('Signed out. See you soon!', 'info'); navigate('/'); }}
          className="btn-outline !border-stone-200 !py-2.5 text-stone-600 hover:!border-rose-300 hover:!bg-rose-50 hover:!text-rose-600"
        >
          <LogOut size={15} /> Sign out
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5"><p className="label !mb-1">Total orders</p><p className="font-display text-2xl font-extrabold">{myOrders.length}</p></div>
        <div className="card p-5"><p className="label !mb-1">Lifetime spend</p><p className="font-display text-2xl font-extrabold">{formatPrice(spent)}</p></div>
        <div className="card flex items-center justify-between p-5">
          <div><p className="label !mb-1">Cart & wishlist</p><p className="font-display text-2xl font-extrabold">{cartCount} / {wishlist.length}</p></div>
          <div className="flex gap-2">
            <Link to="/cart" className="rounded-full bg-stone-100 p-2.5 text-stone-600 hover:bg-stone-200" aria-label="Cart"><ShoppingBag size={16} /></Link>
            <Link to="/wishlist" className="rounded-full bg-stone-100 p-2.5 text-stone-600 hover:bg-stone-200" aria-label="Wishlist"><Heart size={16} /></Link>
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-2 border-b border-stone-200">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-t-xl px-5 py-3 text-sm font-bold transition ${
              tab === t.id ? 'bg-white text-indigo-600 shadow-soft' : 'text-stone-500 hover:text-stone-900'
            }`}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="card mt-6 max-w-2xl p-6">
          <h2 className="font-display font-extrabold">Profile details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Full name</label>
              <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="label">Email</label>
              <input value={user.email} disabled className="input-field bg-stone-50 text-stone-400" />
            </div>
            <div>
              <label className="label">Phone</label>
              <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="+1 555 000 1234" className="input-field" />
            </div>
            <div>
              <label className="label">Default address</label>
              <input value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} placeholder="123 Hudson Street, New York" className="input-field" />
            </div>
          </div>
          <button
            onClick={() => { updateProfile(form); toast('Profile updated'); }}
            className="btn-primary mt-6"
          >
            Save changes
          </button>
        </div>
      )}

      {tab === 'orders' && (
        <div className="mt-6 space-y-4">
          {myOrders.length === 0 ? (
            <div className="card flex flex-col items-center gap-3 py-16 text-center">
              <Package size={28} className="text-stone-300" />
              <p className="font-display font-bold">No orders yet</p>
              <p className="text-sm text-stone-500">When you place an order it will show up here.</p>
              <Link to="/shop" className="btn-primary mt-1">Start shopping</Link>
            </div>
          ) : (
            myOrders.map((o) => (
              <div key={o.id} className="card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-stone-50/60 px-5 py-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <span><span className="text-stone-400">Order</span> <span className="font-bold text-stone-900">{o.id}</span></span>
                    <span><span className="text-stone-400">Placed</span> <span className="font-bold text-stone-900">{new Date(o.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
                    <span className={`rounded-full px-2.5 py-1 font-bold ${statusStyles[o.status] || statusStyles.Processing}`}>{o.status}</span>
                  </div>
                  <span className="font-display font-extrabold">{formatPrice(o.total)}</span>
                </div>
                <div className="flex gap-3 overflow-x-auto p-5 no-scrollbar">
                  {o.items.map((it) => (
                    <div key={it.id} className="shrink-0">
                      <img src={it.image} alt={it.name} className="h-16 w-16 rounded-xl object-cover" />
                      <p className="mt-1 w-16 truncate text-[11px] font-semibold text-stone-500">×{it.qty}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

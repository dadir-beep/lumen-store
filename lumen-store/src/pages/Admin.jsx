import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, DollarSign, Package, Plus, Trash2, Users } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, formatPrice } from '../data/products';

const emptyProduct = { name: '', category: 'Audio', price: '', stock: '', image: '', description: '' };

export default function Admin() {
  const { user, products, orders, users, deleteProduct, addProduct, toast } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyProduct);
  const [errors, setErrors] = useState({});

  const stats = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const lowStock = products.filter((p) => p.stock <= 10).length;
    return { revenue, orders: orders.length, products: products.length, customers: users.length, lowStock };
  }, [orders, products, users]);

  const chart = useMemo(() => {
    const days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d;
    });
    return days.map((d) => {
      const total = orders
        .filter((o) => new Date(o.date).toDateString() === d.toDateString())
        .reduce((s, o) => s + o.total, 0);
      return { label: d.toLocaleDateString('en-US', { weekday: 'short' }), total };
    });
  }, [orders]);

  const maxChart = Math.max(...chart.map((c) => c.total), 1);

  if (user?.role !== 'admin') {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600"><BarChart3 size={26} /></span>
        <h1 className="font-display text-2xl font-extrabold">Admins only</h1>
        <p className="max-w-sm text-sm text-stone-500">
          This dashboard requires an administrator account. Use <span className="font-mono font-bold">admin@lumen.com / admin123</span> to explore it.
        </p>
        <Link to="/login" state={{ from: '/admin' }} className="btn-primary mt-2">Sign in as admin</Link>
      </div>
    );
  }

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submitProduct = (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 3) er.name = 'Name is required';
    if (!Number(form.price) || Number(form.price) <= 0) er.price = 'Enter a valid price';
    if (!form.image.trim() || !/^https?:\/\/.+/.test(form.image)) er.image = 'Enter a valid image URL (https://…)';
    if (form.description.trim().length < 10) er.description = 'Add a short description';
    setErrors(er);
    if (Object.keys(er).length) return;
    addProduct({
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock) || 10,
      image: form.image.trim(),
      description: form.description.trim(),
      features: ['New in catalogue', 'Quality checked by LUMEN'],
    });
    toast(`${form.name.trim()} added to the catalogue`);
    setForm(emptyProduct);
    setShowForm(false);
  };

  const statCards = [
    { icon: DollarSign, label: 'Total revenue', value: formatPrice(stats.revenue), tone: 'bg-emerald-50 text-emerald-600' },
    { icon: Package, label: 'Orders', value: stats.orders, tone: 'bg-indigo-50 text-indigo-600' },
    { icon: BarChart3, label: 'Products live', value: stats.products, tone: 'bg-violet-50 text-violet-600' },
    { icon: Users, label: 'Registered users', value: stats.customers, tone: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="container-site animate-fade-in py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Dashboard</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">Store overview</h1>
        </div>
        <button onClick={() => setShowForm((v) => !v)} className="btn-accent !py-2.5">
          <Plus size={16} /> {showForm ? 'Close' : 'Add product'}
        </button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="card flex items-center gap-4 p-5">
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.tone}`}><s.icon size={20} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">{s.label}</p>
              <p className="font-display text-2xl font-extrabold">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={submitProduct} className="card mt-6 p-6">
          <h2 className="font-display font-extrabold">New product</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="label">Name</label>
              <input value={form.name} onChange={set('name')} className={`input-field ${errors.name ? '!border-rose-400' : ''}`} placeholder="Nimbus Ceramic Mug" />
              {errors.name && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.name}</p>}
            </div>
            <div>
              <label className="label">Category</label>
              <select value={form.category} onChange={set('category')} className="input-field cursor-pointer">
                {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Price ($)</label>
                <input type="number" min="1" value={form.price} onChange={set('price')} className={`input-field ${errors.price ? '!border-rose-400' : ''}`} placeholder="49" />
                {errors.price && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.price}</p>}
              </div>
              <div>
                <label className="label">Stock</label>
                <input type="number" min="0" value={form.stock} onChange={set('stock')} className="input-field" placeholder="20" />
              </div>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="label">Image URL</label>
              <input value={form.image} onChange={set('image')} className={`input-field ${errors.image ? '!border-rose-400' : ''}`} placeholder="https://images.unsplash.com/…" />
              {errors.image && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.image}</p>}
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="label">Description</label>
              <textarea rows={3} value={form.description} onChange={set('description')} className={`input-field resize-none ${errors.description ? '!border-rose-400' : ''}`} placeholder="A short, honest description of the product…" />
              {errors.description && <p className="mt-1 text-xs font-semibold text-rose-600">{errors.description}</p>}
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5"><Plus size={15} /> Add to catalogue</button>
        </form>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className="card p-6">
          <h2 className="font-display font-extrabold">Revenue — last 7 days</h2>
          <div className="mt-6 flex h-44 items-stretch gap-3">
            {chart.map((c) => (
              <div key={c.label} className="flex flex-1 flex-col">
                <span className="h-4 text-center text-[10px] font-bold text-stone-500">
                  {c.total > 0 ? `$${Math.round(c.total)}` : ''}
                </span>
                <div className="flex flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-violet-500 transition-all"
                    style={{ height: `${Math.max((c.total / maxChart) * 100, c.total > 0 ? 6 : 3)}%` }}
                  />
                </div>
                <span className="h-4 text-center text-[10px] font-bold text-stone-400">{c.label}</span>
              </div>
            ))}
          </div>
          {orders.length === 0 && <p className="mt-4 text-center text-xs text-stone-400">Orders placed at checkout will populate this chart.</p>}
        </div>

        <div className="card p-6">
          <h2 className="font-display font-extrabold">Recent orders</h2>
          {orders.length === 0 ? (
            <p className="mt-6 text-center text-sm text-stone-400">No orders yet. Place one from the storefront to see it here.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-100 text-xs uppercase tracking-wider text-stone-400">
                    <th className="pb-3 font-bold">Order</th>
                    <th className="pb-3 font-bold">Customer</th>
                    <th className="pb-3 font-bold">Date</th>
                    <th className="pb-3 font-bold">Items</th>
                    <th className="pb-3 font-bold">Total</th>
                    <th className="pb-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 8).map((o) => (
                    <tr key={o.id} className="border-b border-stone-50 last:border-0">
                      <td className="py-3 font-bold">{o.id}</td>
                      <td className="py-3 text-stone-600">{o.name}</td>
                      <td className="py-3 text-stone-500">{new Date(o.date).toLocaleDateString()}</td>
                      <td className="py-3 text-stone-500">{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                      <td className="py-3 font-bold">{formatPrice(o.total)}</td>
                      <td className="py-3"><span className="chip">{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="card mt-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold">Products ({products.length})</h2>
          {stats.lowStock > 0 && <span className="chip bg-rose-50 text-rose-600">{stats.lowStock} low on stock</span>}
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-stone-100 text-xs uppercase tracking-wider text-stone-400">
                <th className="pb-3 font-bold">Product</th>
                <th className="pb-3 font-bold">Category</th>
                <th className="pb-3 font-bold">Price</th>
                <th className="pb-3 font-bold">Rating</th>
                <th className="pb-3 font-bold">Stock</th>
                <th className="pb-3 font-bold"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-stone-50 last:border-0">
                  <td className="py-2.5">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                      <Link to={`/product/${p.id}`} className="font-bold hover:text-indigo-600">{p.name}</Link>
                    </div>
                  </td>
                  <td className="py-2.5 text-stone-500">{p.category}</td>
                  <td className="py-2.5 font-bold">{formatPrice(p.price)}</td>
                  <td className="py-2.5 text-stone-500">{p.rating.toFixed(1)}</td>
                  <td className={`py-2.5 font-bold ${p.stock <= 10 ? 'text-rose-600' : 'text-stone-700'}`}>{p.stock}</td>
                  <td className="py-2.5 text-right">
                    <button
                      onClick={() => { deleteProduct(p.id); toast(`${p.name} removed from catalogue`, 'info'); }}
                      className="rounded-full p-2 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete product"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

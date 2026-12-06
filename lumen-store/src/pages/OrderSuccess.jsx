import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

export default function OrderSuccess() {
  const { id } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center">
        <h1 className="font-display text-2xl font-extrabold">Order not found</h1>
        <Link to="/shop" className="btn-primary mt-2">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="container-site flex justify-center py-16 animate-fade-in">
      <div className="w-full max-w-2xl">
        <div className="card overflow-hidden">
          <div className="flex flex-col items-center bg-gradient-to-b from-emerald-50 to-white px-8 pb-8 pt-12 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lift">
              <CheckCircle2 size={38} />
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">Order confirmed</h1>
            <p className="mt-2 text-sm text-stone-500">
              Thank you, {order.name.split(' ')[0]}. Your order is being prepared and a confirmation was sent to{' '}
              <span className="font-bold text-stone-900">{order.email}</span>.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <span className="chip">Order {order.id}</span>
              <span className="chip">Est. delivery {new Date(new Date(order.date).getTime() + 4 * 86400000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</span>
              <span className="chip">Status: {order.status}</span>
            </div>
          </div>

          <div className="border-t border-stone-100 px-8 py-6">
            <h2 className="flex items-center gap-2 font-display font-extrabold"><Package size={17} className="text-indigo-600" /> Items ({order.items.reduce((s, i) => s + i.qty, 0)})</h2>
            <div className="mt-4 space-y-3">
              {order.items.map((it) => (
                <div key={it.id} className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="h-12 w-12 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{it.name}</p>
                    <p className="text-xs text-stone-500">{formatPrice(it.price)} × {it.qty}</p>
                  </div>
                  <span className="text-sm font-bold">{formatPrice(it.price * it.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-stone-100 pt-4">
              <span className="font-display font-bold">Total paid</span>
              <span className="font-display text-xl font-extrabold">{formatPrice(order.total)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-stone-100 bg-stone-50/60 px-8 py-6 sm:flex-row">
            <Link to="/shop" className="btn-primary flex-1">Continue shopping</Link>
            <Link to="/account" className="btn-outline flex-1">Track in my account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

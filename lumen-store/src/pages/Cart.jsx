import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

export default function Cart() {
  const { cart, getProduct, updateQty, removeFromCart, clearCart, cartSubtotal } = useStore();
  const navigate = useNavigate();
  const shipping = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 9.99;
  const total = cartSubtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-stone-400">
          <ShoppingBag size={32} />
        </span>
        <h1 className="font-display text-2xl font-extrabold">Your cart is empty</h1>
        <p className="max-w-sm text-sm text-stone-500">
          Looks like you have not added anything yet. The catalogue is full of things worth wanting.
        </p>
        <Link to="/shop" className="btn-primary mt-2">Start shopping <ArrowRight size={16} /></Link>
      </div>
    );
  }

  return (
    <div className="container-site animate-fade-in py-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Your cart</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">
            {cart.reduce((s, i) => s + i.qty, 0)} item{cart.length > 1 ? 's' : ''} ready for checkout
          </h1>
        </div>
        <button onClick={clearCart} className="text-sm font-bold text-stone-400 transition hover:text-rose-600">
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((item) => {
            const p = getProduct(item.id);
            if (!p) return null;
            return (
              <div key={item.id} className="card flex gap-4 p-4 sm:gap-6">
                <Link to={`/product/${p.id}`} className="block h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-32 sm:w-32">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">{p.category}</span>
                      <Link to={`/product/${p.id}`} className="block font-display font-bold leading-snug transition hover:text-indigo-600">
                        {p.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-stone-500">{formatPrice(p.price)} each</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="rounded-full p-2 text-stone-400 transition hover:bg-rose-50 hover:text-rose-600" aria-label="Remove item">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-full border border-stone-200">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="p-2 text-stone-500 transition hover:text-stone-900" aria-label="Decrease">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, Math.min(p.stock, item.qty + 1))} className="p-2 text-stone-500 transition hover:text-stone-900" aria-label="Increase">
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-display text-lg font-extrabold">{formatPrice(p.price * item.qty)}</span>
                  </div>
                </div>
              </div>
            );
          })}
          <Link to="/shop" className="inline-flex items-center gap-1 pt-2 text-sm font-bold text-stone-600 transition hover:text-indigo-600">
            ← Continue shopping
          </Link>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-lg font-extrabold">Order summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-stone-500">Subtotal</dt>
                <dd className="font-bold">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-stone-500">Shipping</dt>
                <dd className="font-bold">{shipping === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shipping)}</dd>
              </div>
              {shipping > 0 && (
                <p className="rounded-xl bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700">
                  Add {formatPrice(150 - cartSubtotal)} more for free shipping.
                </p>
              )}
              <div className="flex justify-between border-t border-stone-200 pt-3">
                <dt className="font-display font-bold">Total</dt>
                <dd className="font-display text-xl font-extrabold">{formatPrice(total)}</dd>
              </div>
            </dl>
            <button onClick={() => navigate('/checkout')} className="btn-accent mt-5 w-full">
              Proceed to checkout <ArrowRight size={16} />
            </button>
            <p className="mt-3 text-center text-[11px] text-stone-400">Taxes calculated at checkout · Secure 256-bit encryption</p>
          </div>
        </div>
      </div>
    </div>
  );
}

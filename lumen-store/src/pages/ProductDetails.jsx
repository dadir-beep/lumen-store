import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, Heart, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import RatingStars from '../components/RatingStars';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, products, addToCart, toggleWishlist, wishlist, toast } = useStore();
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center">
        <h1 className="font-display text-2xl font-extrabold">Product not found</h1>
        <p className="text-stone-500">This item may have been removed from the catalogue.</p>
        <button onClick={() => navigate('/shop')} className="btn-primary">Back to shop</button>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wished = wishlist.includes(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  const handleAdd = () => {
    addToCart(product.id, qty);
    toast(`${qty} × ${product.name} added to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="container-site animate-fade-in py-8">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-stone-400">
        <Link to="/" className="hover:text-stone-900">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-stone-900">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-stone-900">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="truncate text-stone-700">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-stone-100">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          {product.badge && (
            <span className="absolute left-5 top-5 rounded-full bg-stone-900 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">{product.category}</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{product.name}</h1>
          <div className="mt-3">
            <RatingStars rating={product.rating} size={16} showCount reviews={product.reviews} />
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-stone-400 line-through">{formatPrice(product.oldPrice)}</span>
                <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-600">Save {discount}%</span>
              </>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-stone-600">{product.description}</p>

          <div className="mt-6">
            <h3 className="label">Highlights</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <p className={`mt-6 text-sm font-bold ${product.stock <= 10 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {product.stock <= 0 ? 'Out of stock' : product.stock <= 10 ? `Only ${product.stock} left in stock` : 'In stock, ships in 24h'}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-stone-200 bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-stone-500 transition hover:text-stone-900" aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-display font-bold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="p-3 text-stone-500 transition hover:text-stone-900" aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>
            <button onClick={handleAdd} disabled={product.stock <= 0} className={`flex-1 transition-all sm:flex-none sm:px-10 ${added ? 'btn-accent !bg-emerald-600 hover:!bg-emerald-500' : 'btn-primary'}`}>
              <ShoppingBag size={16} /> {added ? 'Added!' : 'Add to cart'}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition active:scale-90 ${
                wished ? 'border-rose-600 bg-rose-600 text-white' : 'border-stone-200 text-stone-500 hover:border-rose-300 hover:text-rose-600'
              }`}
            >
              <Heart size={18} className={wished ? 'fill-current' : ''} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-stone-200 pt-6">
            {[
              { icon: Truck, label: 'Free shipping over $150' },
              { icon: RotateCcw, label: '30-day free returns' },
              { icon: ShieldCheck, label: '2-year warranty included' },
            ].map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-2 text-center">
                <p.icon size={20} className="text-indigo-600" />
                <span className="text-[11px] font-semibold leading-tight text-stone-500">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">You may also like</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

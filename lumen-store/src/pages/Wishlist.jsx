import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlistProducts, toggleWishlist, addToCart, toast } = useStore();

  if (wishlistProducts.length === 0) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 text-rose-400">
          <Heart size={32} />
        </span>
        <h1 className="font-display text-2xl font-extrabold">Your wishlist is empty</h1>
        <p className="max-w-sm text-sm text-stone-500">Tap the heart on any product to save it here for later.</p>
        <Link to="/shop" className="btn-primary mt-2">Discover products</Link>
      </div>
    );
  }

  return (
    <div className="container-site animate-fade-in py-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Saved for later</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">Your wishlist</h1>
          <p className="mt-1 text-sm text-stone-500">{wishlistProducts.length} saved item{wishlistProducts.length > 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => {
            wishlistProducts.forEach((p) => addToCart(p.id));
            toast('All wishlist items added to cart');
          }}
          className="btn-primary hidden sm:inline-flex"
        >
          <ShoppingBag size={16} /> Add all to cart
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {wishlistProducts.map((p) => (
          <div key={p.id} className="relative">
            <ProductCard product={p} />
            <button
              onClick={() => toggleWishlist(p.id)}
              className="absolute -top-2 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-rose-600 shadow-soft transition hover:bg-rose-600 hover:text-white"
              aria-label="Remove from wishlist"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

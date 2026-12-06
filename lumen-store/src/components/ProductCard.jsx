import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';
import RatingStars from './RatingStars';

const badgeStyles = {
  'Best Seller': 'bg-stone-900 text-white',
  New: 'bg-emerald-600 text-white',
  Sale: 'bg-rose-600 text-white',
};

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, toast } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <div className="card group relative flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lift">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.badge && (
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${badgeStyles[product.badge]}`}>
            {product.badge}
          </span>
        )}
      </Link>

      <button
        onClick={() => toggleWishlist(product.id)}
        aria-label="Toggle wishlist"
        className={`absolute right-3 top-3 rounded-full p-2.5 shadow-soft transition-all active:scale-90 ${
          wished ? 'bg-rose-600 text-white' : 'bg-white/90 text-stone-500 hover:text-rose-600'
        }`}
      >
        <Heart size={16} className={wished ? 'fill-current' : ''} />
      </button>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-600">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`} className="font-display font-semibold leading-snug transition-colors hover:text-indigo-600">
          {product.name}
        </Link>
        <RatingStars rating={product.rating} showCount reviews={product.reviews} />
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-stone-400 line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            onClick={() => {
              addToCart(product.id);
              toast(`${product.name} added to cart`);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white transition-all hover:bg-indigo-600 active:scale-90"
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

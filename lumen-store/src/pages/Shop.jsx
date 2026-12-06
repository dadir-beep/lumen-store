import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

const MAX_PRICE = 1000;
const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function Shop() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('featured');
  const [onlySale, setOnlySale] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSearch(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        p.price <= maxPrice &&
        p.rating >= minRating &&
        (!onlySale || p.oldPrice) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q))
    );
    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'newest': list = [...list].sort((a, b) => b.createdAt - a.createdAt); break;
      default: list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, search, category, maxPrice, minRating, onlySale, sort]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setOnlySale(false);
    setSort('featured');
    setSearchParams({});
  };

  const activeFilterCount = (category !== 'All' ? 1 : 0) + (maxPrice < MAX_PRICE ? 1 : 0) + (minRating > 0 ? 1 : 0) + (onlySale ? 1 : 0);

  const Filters = (
    <div className="space-y-7">
      <div>
        <h4 className="font-display text-sm font-bold uppercase tracking-widest text-stone-400">Category</h4>
        <div className="mt-3 flex flex-col gap-1">
          {['All', ...CATEGORIES.map((c) => c.name)].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                category === c ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-display text-sm font-bold uppercase tracking-widest text-stone-400">
          Max price · ${maxPrice}
        </h4>
        <input
          type="range"
          min={25}
          max={MAX_PRICE}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-stone-400">
          <span>$25</span>
          <span>${MAX_PRICE}</span>
        </div>
      </div>

      <div>
        <h4 className="font-display text-sm font-bold uppercase tracking-widest text-stone-400">Rating</h4>
        <div className="mt-3 flex flex-col gap-1">
          {[0, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                minRating === r ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {r === 0 ? 'Any rating' : `${r} & up`}
            </button>
          ))}
        </div>
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-xl bg-stone-100 px-3 py-2.5">
        <span className="text-sm font-semibold text-stone-700">On sale only</span>
        <input type="checkbox" checked={onlySale} onChange={(e) => setOnlySale(e.target.checked)} className="h-4 w-4 accent-indigo-600" />
      </label>

      {activeFilterCount > 0 && (
        <button onClick={resetFilters} className="flex w-full items-center justify-center gap-1 rounded-xl border border-stone-200 py-2.5 text-sm font-bold text-stone-600 transition hover:border-rose-300 hover:text-rose-600">
          <X size={14} /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-site animate-fade-in py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">The catalogue</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">
            {category === 'All' ? 'Shop everything' : category}
          </h1>
          <p className="mt-1 text-sm text-stone-500">{filtered.length} of {products.length} products</p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" className="input-field rounded-full pl-10" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field w-auto cursor-pointer rounded-full pr-8 font-semibold">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <button onClick={() => setFiltersOpen((v) => !v)} className="relative flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 text-sm font-bold text-stone-700 lg:hidden">
            <SlidersHorizontal size={15} /> Filters
            {activeFilterCount > 0 && <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white">{activeFilterCount}</span>}
          </button>
        </div>
      </div>

      {filtersOpen && <div className="card mt-5 p-5 lg:hidden">{Filters}</div>}

      <div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]">
        <aside className="sticky top-24 hidden self-start lg:block">
          <div className="card p-5">{Filters}</div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="card flex flex-col items-center gap-4 py-24 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                <Search size={26} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">No products match your filters</h3>
                <p className="mt-1 text-sm text-stone-500">Try widening the price range or clearing the search.</p>
              </div>
              <button onClick={resetFilters} className="btn-primary">Clear all filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p, i) => (
                <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

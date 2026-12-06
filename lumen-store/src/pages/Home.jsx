import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Headphones, RotateCcw, Sparkles, Star, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, HERO_IMAGE, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import RatingStars from '../components/RatingStars';

const perks = [
  { icon: Truck, title: 'Free Shipping', text: 'On all orders over $150, worldwide.' },
  { icon: RotateCcw, title: '30-Day Returns', text: 'Changed your mind? No questions asked.' },
  { icon: BadgeCheck, title: '2-Year Warranty', text: 'Every product, covered by default.' },
  { icon: Headphones, title: 'Human Support', text: 'Real people, 7 days a week.' },
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Product Designer, Berlin',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    text: 'The Aurora headphones are the best purchase I have made in years. Packaging, delivery speed, the product itself — everything feels considered.',
  },
  {
    name: 'Marcus Webb',
    role: 'Photographer, Austin',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    text: 'Ordered the Field camera on Monday, shooting with it by Thursday. LUMEN has quietly become my first stop for gear.',
  },
  {
    name: 'Amelia Torres',
    role: 'Interior Stylist, Lisbon',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
    text: 'The Oslo chair is a sculptural piece. Guests always ask where it is from — and the delivery team even carried it up two flights of stairs.',
  },
];

export default function Home() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const newArrivals = [...products].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4);
  const heroProduct = products.find((p) => p.id === 'p1');

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="container-site relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="chip bg-white/10 text-indigo-200">
              <Sparkles size={12} /> Autumn Collection · 2026
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Goods that earn
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-amber-300 bg-clip-text text-transparent">
                their keep.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-stone-400 sm:text-lg">
              A tightly curated catalogue of audio, wearables, home and tech — every piece tested by our team, shipped free over $150.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-accent">
                Shop the collection <ArrowRight size={16} />
              </Link>
              <Link to="/shop?category=Audio" className="btn-outline border-white/30 text-white hover:bg-white hover:text-stone-900">
                Explore audio
              </Link>
            </div>
            <div className="mt-10 flex gap-8 sm:gap-12">
              {[
                ['18+', 'Curated products'],
                ['4.8', 'Average rating'],
                ['32k', 'Happy customers'],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-extrabold sm:text-3xl">{n}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-stone-500">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden animate-fade-up lg:block" style={{ animationDelay: '150ms' }}>
            <div className="relative ml-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-lift">
              <img src={HERO_IMAGE} alt="Meridian chronograph" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 to-transparent" />
            </div>
            <div className="absolute -left-8 top-10 animate-float rounded-2xl bg-white p-4 text-stone-900 shadow-lift">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-1.5 text-xs font-semibold text-stone-500">4.8 from 12,400+ reviews</p>
            </div>
            {heroProduct && (
              <Link to={`/product/${heroProduct.id}`} className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-stone-900 shadow-lift transition hover:-translate-y-1">
                <img src={heroProduct.image} alt={heroProduct.name} className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Best Seller</p>
                  <p className="text-sm font-bold">{heroProduct.name}</p>
                  <p className="text-xs text-stone-500">{formatPrice(heroProduct.price)}</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="container-site -mt-0 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <div key={p.title} className="card animate-fade-up flex items-start gap-4 p-5" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <p.icon size={20} />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold">{p.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-stone-500">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-site py-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Browse</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Shop by category</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-bold text-stone-900 transition hover:text-indigo-600 sm:inline-flex">
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.name}
              to={`/shop?category=${c.name}`}
              className="group relative aspect-[3/4] animate-fade-up overflow-hidden rounded-2xl"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/10 to-transparent" />
              <div className="absolute bottom-0 p-4 text-white">
                <p className="font-display text-sm font-bold">{c.name}</p>
                <p className="text-[11px] text-stone-300">{c.tagline}</p>
                <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Shop now <ArrowRight size={11} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-site py-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Handpicked</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Featured products</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-bold text-stone-900 transition hover:text-indigo-600 sm:inline-flex">
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Promo banner */}
      <section className="container-site py-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 px-8 py-14 text-white sm:px-14">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative max-w-lg">
            <span className="chip bg-white/15 text-white">Limited time</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Autumn sale — up to 25% off selected styles
            </h2>
            <p className="mt-3 text-indigo-100">
              Denim, audio classics and desk essentials. When they are gone, they are gone.
            </p>
            <Link to="/shop" className="btn-primary mt-7 !bg-white !text-stone-900 hover:!bg-stone-100">
              Shop the sale <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-site py-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Just landed</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">New arrivals</h2>
          </div>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((p, i) => (
            <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="container-site">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Wall of love</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Trusted by people with good taste
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={t.name} className="card animate-fade-up flex flex-col p-6" style={{ animationDelay: `${i * 100}ms` }}>
                <RatingStars rating={5} size={15} />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <img src={t.image} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, MapPin, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/products';

const emptyForm = {
  name: '', email: '', phone: '', address: '', city: '', zip: '', country: 'United States',
  cardName: '', cardNumber: '', expiry: '', cvc: '',
};

export default function Checkout() {
  const { cart, getProduct, cartSubtotal, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    name: user?.name || '',
    email: user?.email || '',
  }));
  const [errors, setErrors] = useState({});

  const shipping = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 9.99;
  const total = cartSubtotal + shipping;

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'cardNumber') v = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    if (k === 'expiry') {
      v = v.replace(/\D/g, '').slice(0, 4);
      if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
    }
    if (k === 'cvc') v = v.replace(/\D/g, '').slice(0, 4);
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email';
    if (form.address.trim().length < 5) er.address = 'Enter your street address';
    if (!form.city.trim()) er.city = 'City is required';
    if (!/^\d{4,6}$/.test(form.zip)) er.zip = 'Enter a valid ZIP code';
    if (form.cardName.trim().length < 2) er.cardName = 'Name on card is required';
    if (form.cardNumber.replace(/\s/g, '').length !== 16) er.cardNumber = 'Enter a 16-digit card number';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) er.expiry = 'Use MM/YY';
    if (!/^\d{3,4}$/.test(form.cvc)) er.cvc = '3–4 digits';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const order = placeOrder({
      email: form.email,
      name: form.name,
      address: `${form.address}, ${form.city}, ${form.zip}, ${form.country}`,
      items: cart.map((i) => {
        const p = getProduct(i.id);
        return { id: i.id, name: p.name, price: p.price, qty: i.qty, image: p.image };
      }),
      total,
    });
    navigate(`/order-success/${order.id}`);
  };

  const field = (key, label, props = {}, icon) => (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">{icon}</span>}
        <input {...props} value={form[key]} onChange={set(key)} className={`input-field ${icon ? 'pl-10' : ''} ${errors[key] ? '!border-rose-400 !ring-rose-100' : ''}`} />
      </div>
      {errors[key] && <p className="mt-1 text-xs font-semibold text-rose-600">{errors[key]}</p>}
    </div>
  );

  if (cart.length === 0) {
    return (
      <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
        <h1 className="font-display text-2xl font-extrabold">Nothing to check out</h1>
        <p className="text-stone-500">Your cart is empty.</p>
        <Link to="/shop" className="btn-primary mt-2">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="container-site animate-fade-in py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Secure checkout</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">Complete your order</h1>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="flex items-center gap-2 font-display font-extrabold"><MapPin size={18} className="text-indigo-600" /> Shipping details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {field('name', 'Full name', { placeholder: 'Alex Morgan' }, <User size={15} />)}
              {field('email', 'Email address', { placeholder: 'you@example.com', type: 'email' })}
              {field('phone', 'Phone (optional)', { placeholder: '+1 555 000 1234', type: 'tel' })}
              <div className="grid grid-cols-2 gap-4">
                {field('city', 'City', { placeholder: 'New York' })}
                {field('zip', 'ZIP code', { placeholder: '10001' })}
              </div>
              {field('address', 'Street address', { placeholder: '123 Hudson Street, Apt 4B' })}
              <div>
                <label className="label">Country</label>
                <select value={form.country} onChange={set('country')} className="input-field cursor-pointer">
                  {['United States', 'United Kingdom', 'Canada', 'Germany', 'France', 'Australia', 'United Arab Emirates', 'Japan'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="flex items-center gap-2 font-display font-extrabold"><CreditCard size={18} className="text-indigo-600" /> Payment</h2>
            <p className="mt-1 text-xs text-stone-500">This is a demo checkout — no real payment is processed.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">{field('cardName', 'Name on card', { placeholder: 'ALEX MORGAN' })}</div>
              {field('cardNumber', 'Card number', { placeholder: '4242 4242 4242 4242', inputMode: 'numeric' })}
              <div className="grid grid-cols-2 gap-4">
                {field('expiry', 'Expiry (MM/YY)', { placeholder: '08/28', inputMode: 'numeric' })}
                {field('cvc', 'CVC', { placeholder: '123', inputMode: 'numeric' })}
              </div>
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-lg font-extrabold">Your order</h2>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {cart.map((i) => {
                const p = getProduct(i.id);
                if (!p) return null;
                return (
                  <div key={i.id} className="flex items-center gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      <span className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white">
                        {i.qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{p.name}</p>
                      <p className="text-xs text-stone-500">{formatPrice(p.price)} × {i.qty}</p>
                    </div>
                    <span className="text-sm font-bold">{formatPrice(p.price * i.qty)}</span>
                  </div>
                );
              })}
            </div>
            <dl className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-stone-500">Subtotal</dt><dd className="font-bold">{formatPrice(cartSubtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone-500">Shipping</dt><dd className="font-bold">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
              <div className="flex justify-between border-t border-stone-200 pt-2">
                <dt className="font-display font-bold">Total</dt>
                <dd className="font-display text-xl font-extrabold">{formatPrice(total)}</dd>
              </div>
            </dl>
            <button type="submit" className="btn-accent mt-5 w-full">
              <Lock size={15} /> Place order · {formatPrice(total)}
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-stone-400">
              By placing this order you agree to our terms. Demo store — no card is charged.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

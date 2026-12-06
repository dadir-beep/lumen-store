import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Register() {
  const { register, toast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined, form: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email';
    if (form.password.length < 6) er.password = 'Minimum 6 characters';
    if (form.confirm !== form.password) er.confirm = 'Passwords do not match';
    setErrors(er);
    if (Object.keys(er).length) return;
    const res = register(form.name.trim(), form.email.trim(), form.password);
    if (!res.ok) return setErrors({ form: res.error });
    toast(`Account created — welcome, ${form.name.split(' ')[0]}!`);
    navigate(location.state?.from || '/');
  };

  const field = (k, label, type, icon, placeholder) => (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">{icon}</span>
      <input type={type} required placeholder={placeholder} value={form[k]} onChange={set(k)}
        className={`input-field pl-10 ${errors[k] ? '!border-rose-400 !ring-rose-100' : ''}`} aria-label={label} />
      {errors[k] && <p className="mt-1 text-xs font-semibold text-rose-600">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="container-site grid min-h-[70vh] items-center gap-10 py-12 lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop" alt="LUMEN" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent" />
          <div className="absolute bottom-0 p-8 text-white">
            <p className="font-display text-2xl font-extrabold">Join 32,000+ members.</p>
            <p className="mt-2 text-sm text-stone-300">Early access to drops, member pricing and a wishlist that follows you everywhere.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm text-stone-500">Takes less than a minute. No card required.</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {errors.form && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{errors.form}</p>}
          {field('name', 'Name', 'text', <User size={15} />, 'Full name')}
          {field('email', 'Email', 'email', <Mail size={15} />, 'Email address')}
          {field('password', 'Password', 'password', <Lock size={15} />, 'Password (min. 6 characters)')}
          {field('confirm', 'Confirm password', 'password', <Lock size={15} />, 'Repeat password')}
          <button className="btn-primary w-full">Create account</button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500">
          Already have an account?{' '}
          <Link to="/login" state={location.state} className="font-bold text-indigo-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

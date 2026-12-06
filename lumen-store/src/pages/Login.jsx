import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Login() {
  const { login, toast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) return setError(res.error);
    toast(`Welcome back, ${res.user.name.split(' ')[0]}!`);
    navigate(location.state?.from || (res.user.role === 'admin' ? '/admin' : '/'));
  };

  return (
    <div className="container-site grid min-h-[70vh] items-center gap-10 py-12 lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop" alt="LUMEN" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent" />
          <div className="absolute bottom-0 p-8 text-white">
            <p className="font-display text-2xl font-extrabold">Good design is a good habit.</p>
            <p className="mt-2 text-sm text-stone-300">Sign in for faster checkout, order tracking and wishlist sync.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-stone-500">Sign in to your LUMEN account.</p>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>}
          <div className="relative">
            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} placeholder="Email address" className="input-field pl-10" />
          </div>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input type="password" required value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} placeholder="Password" className="input-field pl-10" />
          </div>
          <button className="btn-primary w-full">Sign in</button>
        </form>

        <div className="card mt-6 space-y-2 bg-stone-100/60 p-4 text-xs text-stone-600 shadow-none">
          <p className="font-bold uppercase tracking-widest text-stone-400">Demo accounts</p>
          <p><span className="font-bold">Customer</span> — demo@lumen.com / demo123</p>
          <p><span className="font-bold">Admin</span> — admin@lumen.com / admin123</p>
        </div>

        <p className="mt-6 text-center text-sm text-stone-500">
          New here?{' '}
          <Link to="/register" state={location.state} className="font-bold text-indigo-600 hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

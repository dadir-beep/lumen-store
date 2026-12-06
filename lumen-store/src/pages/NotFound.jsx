import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-site flex flex-col items-center gap-4 py-32 text-center animate-fade-in">
      <p className="font-display text-8xl font-extrabold text-stone-200">404</p>
      <h1 className="font-display text-2xl font-extrabold">This page wandered off</h1>
      <p className="text-sm text-stone-500">The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn-primary mt-2">Back to homepage</Link>
    </div>
  );
}

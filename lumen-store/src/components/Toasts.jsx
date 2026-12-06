import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const styles = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  info: 'border-indigo-200 bg-indigo-50 text-indigo-800',
  error: 'border-rose-200 bg-rose-50 text-rose-800',
};

const icons = {
  success: <CheckCircle2 size={18} className="text-emerald-600" />,
  info: <Info size={18} className="text-indigo-600" />,
  error: <XCircle size={18} className="text-rose-600" />,
};

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex w-80 max-w-[calc(100vw-3rem)] flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className={`animate-fade-up flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-lift ${styles[t.type] || styles.success}`}>
          {icons[t.type] || icons.success}
          {t.msg}
        </div>
      ))}
    </div>
  );
}

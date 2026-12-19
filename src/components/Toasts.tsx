import { useArsenal } from '../hooks/useArsenal';

export default function Toasts() {
  const { toasts } = useArsenal();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-80 flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-lg border px-4 py-3 text-sm shadow-lg shadow-black/40 ${
            toast.kind === 'error'
              ? 'border-red-500/40 bg-red-950/90 text-red-200'
              : toast.kind === 'info'
                ? 'border-slate-500/40 bg-surface-700/95 text-slate-200'
                : 'border-emerald-500/40 bg-emerald-950/90 text-emerald-200'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

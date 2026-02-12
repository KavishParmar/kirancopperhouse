import { CloseIcon } from './Icons.jsx';

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  if (activeIndex === null) return null;
  const item = items[activeIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="relative max-w-4xl w-full">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white text-textDark"
          aria-label="Close"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        <img src={item.image} alt={item.alt} className="w-full rounded-2xl object-cover" />
        <div className="mt-4 flex items-center justify-between text-white">
          <p className="text-sm">{item.caption}</p>
          <div className="flex gap-2">
            <button onClick={onPrev} className="rounded-lg border border-white/30 px-3 py-1 text-sm">Prev</button>
            <button onClick={onNext} className="rounded-lg border border-white/30 px-3 py-1 text-sm">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

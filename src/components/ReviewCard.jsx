import { StarIcon } from './Icons.jsx';

export default function ReviewCard({ review }) {
  return (
    <article className="card border border-border p-6">
      <div className="flex items-center gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <StarIcon key={index} className="h-4 w-4 text-amber-400" />
        ))}
      </div>
      <p className="mt-4 text-sm italic text-textLight">“{review.text}”</p>
      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
          {review.initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-textDark">{review.name}</div>
          <div className="text-xs text-textLight">Verified Customer</div>
        </div>
      </div>
    </article>
  );
}

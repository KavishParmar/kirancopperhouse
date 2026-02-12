export default function InstagramGallery({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <a
          key={item.link || index}
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="group overflow-hidden rounded-xl border border-border bg-white"
        >
          <div className="relative">
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {item.isVideo ? (
              <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                Reel
              </span>
            ) : null}
          </div>
          <div className="px-3 py-2 text-sm font-medium text-textDark">
            {item.caption}
          </div>
        </a>
      ))}
    </div>
  );
}

import { useMemo, useState } from 'react';
import SEO from '../components/SEO.jsx';
import FadeIn from '../components/FadeIn.jsx';
import { galleryItems } from '../data/gallery.js';
import { feedInstagram } from '../data/instagram.js';
import InstagramGallery from '../components/InstagramGallery.jsx';

const tabs = ['All', ...new Set(galleryItems.map((item) => item.category))];

export default function Gallery() {
  const [active, setActive] = useState('All');

  const items = useMemo(() => {
    if (active === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <div className="section-pad">
      <SEO title="Gallery" description="Latest Instagram photos and reels from Kiran Copper House." />
      <div className="container-shell">
        <FadeIn>
          <h1 className="text-3xl font-bold text-textDark">Gallery</h1>
          <p className="mt-2 text-sm text-textLight">Synced from @kiran.copper.house. Tap any item to open the original post.</p>
        </FadeIn>

        <div className="mt-8 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${active === tab ? 'bg-primary text-white' : 'bg-white text-textDark border border-border'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3">
          {items.map((item, index) => (
            <a
              key={`${item.link}-${index}`}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="group relative block w-full overflow-hidden rounded-2xl border border-border text-left"
            >
              <img
                src={item.image}
                alt={item.alt || item.caption}
                loading="lazy"
                className="w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/65 px-4 py-2 text-sm font-semibold text-white">
                {item.caption}
              </div>
            </a>
          ))}
        </div>

        <section className="mt-16">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Latest from Instagram @kiran.copper.house</h2>
            <p className="mt-2 text-sm text-textLight">Auto-update feed (manual refresh).</p>
          </FadeIn>
          <div className="mt-10">
            <InstagramGallery items={feedInstagram} />
          </div>
        </section>
      </div>
    </div>
  );
}

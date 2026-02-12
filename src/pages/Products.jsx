import { useMemo, useState } from 'react';
import SEO from '../components/SEO.jsx';
import ProductCard from '../components/ProductCard.jsx';
import FadeIn from '../components/FadeIn.jsx';
import { accessories, deals } from '../data/services.js';
import { products } from '../data/products.js';

const brandOptions = ['All', 'Apple', 'Samsung', 'Xiaomi', 'Realme', 'Vivo', 'Oppo', 'OnePlus', 'Motorola', 'Others'];
const priceOptions = [
  { label: 'All', value: 'all' },
  { label: 'Under ₹10,000', value: 'under-10' },
  { label: '₹10,000-20,000', value: '10-20' },
  { label: '₹20,000-40,000', value: '20-40' },
  { label: '₹40,000+', value: '40+' },
];
const featureOptions = ['All', '5G', 'High Camera', 'Gaming', 'Battery Life', 'Lightweight'];

export default function Products() {
  const [brand, setBrand] = useState('All');
  const [price, setPrice] = useState('all');
  const [feature, setFeature] = useState('All');

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const brandMatch = brand === 'All' || item.brand === brand || (brand === 'Others' && !brandOptions.includes(item.brand));
      const priceMatch = price === 'all' || item.priceBucket === price;
      const featureMatch =
        feature === 'All' ||
        (feature === 'High Camera' && item.features.includes('Camera')) ||
        (feature === 'Gaming' && item.features.includes('Gaming')) ||
        (feature === 'Battery Life' && item.features.includes('Battery')) ||
        (feature === 'Lightweight' && item.features.includes('Lightweight')) ||
        (feature === '5G' && item.features.includes('5G'));
      return brandMatch && priceMatch && featureMatch;
    });
  }, [brand, price, feature]);

  return (
    <div className="section-pad">
      <SEO title="Products" description="Explore smartphones and accessories at Kiran Copper House." />
      <div className="container-shell">
        <FadeIn>
          <h1 className="text-3xl font-bold text-textDark">Smartphones & Accessories</h1>
          <p className="mt-2 text-sm text-textLight">Browse the latest models with best prices in Rajgarh.</p>
        </FadeIn>

        <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-white p-4 md:grid-cols-3">
          <div>
            <label className="text-sm font-semibold">Brand</label>
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
            >
              {brandOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold">Price</label>
            <select
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
            >
              {priceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold">Feature</label>
            <select
              value={feature}
              onChange={(event) => setFeature(event.target.value)}
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
            >
              {featureOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <section className="mt-16">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Accessories</h2>
            <p className="mt-2 text-sm text-textLight">Everything you need to protect and power your phone.</p>
          </FadeIn>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {accessories.map((item) => (
              <div key={item.title} className="card border border-border p-6">
                <h3 className="text-lg font-semibold text-textDark">{item.title}</h3>
                <p className="mt-2 text-sm text-textLight">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <FadeIn>
            <div className="rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-white to-secondary/10 p-6">
              <h2 className="text-2xl font-bold text-textDark">Special Offers This Month</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {deals.map((deal) => (
                  <div key={deal.title} className="rounded-xl bg-white p-4 shadow-soft">
                    <h3 className="text-sm font-semibold text-textDark">{deal.title}</h3>
                    <p className="mt-2 text-xs text-textLight">{deal.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}

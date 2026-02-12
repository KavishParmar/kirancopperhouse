import { whatsappLink } from '../data/site.js';

export default function ProductCard({ product }) {
  return (
    <article className="card group overflow-hidden border border-border">
      <div className="relative">
        <img
          src={product.image}
          alt={`${product.brand} ${product.model} available at Kiran Copper House Rajgarh`}
          className="aspect-square w-full object-cover"
          loading="lazy"
        />
        <span className="badge absolute left-3 top-3 bg-white/90 text-textDark">{product.brand}</span>
        <span className={`absolute right-3 top-3 ${product.status === 'In Stock' ? 'badge-stock' : 'badge-pre'}`}>
          {product.status}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-base font-semibold text-textDark">{product.model}</h3>
        <ul className="text-xs text-textLight">
          {product.specs.map((spec) => (
            <li key={spec}>• {spec}</li>
          ))}
        </ul>
        <div className="text-sm font-semibold text-primary">{product.price}</div>
        <a
          href={whatsappLink(`Hi, I want to know about ${product.model}`)}
          className="btn-primary w-full"
          target="_blank"
          rel="noreferrer"
        >
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}

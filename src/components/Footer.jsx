import { NavLink } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons.jsx';
import { phoneLink, siteInfo, whatsappLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <img src="/images/logo.jpg" alt="Kiran Copper House logo" className="h-12" />
          <p className="mt-4 text-sm text-textLight">{siteInfo.tagline}</p>
          <div className="mt-4 flex items-center gap-3">
            {siteInfo.instagram.map((link) => (
              <a
                key={link}
                href={link}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={siteInfo.facebook}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink('Hi Kiran Copper House, I need help with')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white"
              aria-label="WhatsApp"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-textDark">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-textLight">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Products', to: '/products' },
              { label: 'Services', to: '/services' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} className="hover:text-primary">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-textDark">Contact Info</h3>
          <div className="mt-4 space-y-3 text-sm text-textLight">
            <p>{siteInfo.addressLine}, {siteInfo.city}</p>
            <p>Phone: {siteInfo.phone}</p>
            <p>WhatsApp: {siteInfo.whatsapp}</p>
            <p>Email: {siteInfo.email}</p>
            <p>Hours: Open 7 Days | 9 AM - 9 PM</p>
          </div>
          <div className="mt-4 flex gap-3">
            <a href={phoneLink} className="btn-secondary">
              <PhoneIcon className="mr-2 h-4 w-4" />
              Call
            </a>
            <a
              href={whatsappLink('Hi Kiran Copper House, I need help with')}
              className="btn-whatsapp"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-slate-50 py-4 text-center text-xs text-textLight">
        © 2024 Kiran Copper House Mobile Shop | Owned by Lucky Jain | Rajgarh, Dhar
      </div>
    </footer>
  );
}


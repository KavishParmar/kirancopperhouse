import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { CloseIcon, InstagramIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons.jsx';
import { phoneLink, siteInfo, whatsappLink } from '../data/site.js';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`fixed top-0 z-50 w-full transition ${scrolled ? 'bg-white/90 shadow-md backdrop-blur' : 'bg-white/70'} `}>
      <nav className="container-shell flex h-20 items-center justify-between md:h-24">
        <NavLink to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.jpg"
            alt="Kiran Copper House logo"
            className="h-10 w-auto"
            loading="lazy"
          />
          <div className="hidden sm:block">
            <div className="text-base font-semibold text-textDark">{siteInfo.name}</div>
            <div className="text-xs text-textLight">Mobile & Accessories</div>
          </div>
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${isActive ? 'text-primary' : 'text-textDark hover:text-primary'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLink('Hi Kiran Copper House, I need help with')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-soft"
            aria-label="WhatsApp"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a
            href={siteInfo.instagram[0]}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white shadow-soft"
            aria-label="Instagram"
            target="_blank"
            rel="noreferrer"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={phoneLink}
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-secondary text-white shadow-soft md:flex"
            aria-label="Call"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
        </div>

        <button
          className="flex items-center justify-center rounded-lg border border-border p-2 text-textDark lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 lg:hidden">
          <div className="flex h-full w-full flex-col bg-white p-6">
            <div className="flex items-center justify-between">
              <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                <img src="/images/logo.jpg" alt="Kiran Copper House logo" className="h-9" />
                <span className="font-semibold">{siteInfo.name}</span>
              </NavLink>
              <button
                className="flex items-center justify-center rounded-full border border-border p-2"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-6 text-lg font-semibold">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => (isActive ? 'text-primary' : 'text-textDark')}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-auto grid gap-3">
              <a
                href={whatsappLink('Hi Kiran Copper House, I need help with')}
                className="btn-whatsapp"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>
              <a href={phoneLink} className="btn-secondary">
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


import SEO from '../components/SEO.jsx';
import ContactForm from '../components/ContactForm.jsx';
import FadeIn from '../components/FadeIn.jsx';
import { MapIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons.jsx';
import { phoneLink, siteInfo, whatsappLink } from '../data/site.js';

export default function Contact() {
  return (
    <div className="section-pad">
      <SEO title="Contact" description="Contact Kiran Copper House for phones, repairs, and services." />
      <div className="container-shell">
        <FadeIn>
          <h1 className="text-3xl font-bold text-textDark">Contact Us</h1>
          <p className="mt-2 text-sm text-textLight">We respond within 2 hours. Visit our shop in Rajgarh.</p>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="card border border-border p-6">
            <h2 className="text-lg font-semibold text-textDark">Contact Information</h2>
            <div className="mt-4 space-y-3 text-sm text-textLight">
              <p>{siteInfo.name}</p>
              <p>{siteInfo.addressLine}, Near {siteInfo.landmark}</p>
              <p>{siteInfo.city}</p>
              <p>Phone: {siteInfo.phone}</p>
              <p>WhatsApp: {siteInfo.whatsapp}</p>
              <p>Email: {siteInfo.email}</p>
              <p>Business Hours: {siteInfo.hours}</p>
            </div>
            <div className="mt-6 grid gap-3">
              <a
                href={whatsappLink('Hi Kiran Copper House, I need assistance with')}
                className="btn-whatsapp"
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a href={phoneLink} className="btn-secondary">
                <PhoneIcon className="mr-2 h-4 w-4" />
                Call Now
              </a>
              <a href={siteInfo.mapDirections} className="btn-secondary" target="_blank" rel="noreferrer">
                <MapIcon className="mr-2 h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Kiran Copper House Location"
            src={siteInfo.mapEmbed}
            className="h-[600px] w-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

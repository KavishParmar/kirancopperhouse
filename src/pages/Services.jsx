import SEO from '../components/SEO.jsx';
import FadeIn from '../components/FadeIn.jsx';
import { repairServices, installServices } from '../data/services.js';
import { PhoneIcon, WhatsAppIcon } from '../components/Icons.jsx';
import { phoneLink, whatsappLink } from '../data/site.js';

export default function Services() {
  return (
    <div className="section-pad">
      <SEO title="Services" description="Repair services, trade-in, and support at Kiran Copper House." />
      <div className="container-shell">
        <FadeIn>
          <h1 className="text-3xl font-bold text-textDark">Repair & Service Center</h1>
          <p className="mt-2 text-sm text-textLight">
            Same-day repairs, genuine parts, and professional support across all brands.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repairServices.map((service) => (
            <div key={service.title} className="card border border-border p-6">
              <h3 className="text-lg font-semibold text-textDark">{service.title}</h3>
              <p className="mt-2 text-sm text-textLight">{service.details}</p>
              <div className="mt-3 text-sm font-semibold text-primary">{service.price}</div>
            </div>
          ))}
        </div>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <FadeIn>
            <div className="card border border-border p-6">
              <h2 className="text-xl font-semibold text-textDark">Buy-Sell-Exchange Services</h2>
              <ul className="mt-3 space-y-2 text-sm text-textLight">
                <li>• Sell Your Old Phone: Get instant cash at fair evaluation.</li>
                <li>• Exchange & Upgrade: Exchange current phone with attractive bonus.</li>
                <li>• Phone Evaluation: Free evaluation of device condition and market value.</li>
                <li>• Instant Payment: Cash, bank transfer, or UPI accepted.</li>
              </ul>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="card border border-border p-6">
              <h2 className="text-xl font-semibold text-textDark">Warranty & Support</h2>
              <ul className="mt-3 space-y-2 text-sm text-textLight">
                <li>• Authorized Service Assistance for all brands.</li>
                <li>• Extended warranty plans for extra protection.</li>
                <li>• Post-purchase software support for 1 year.</li>
                <li>• Technical consultation and troubleshooting.</li>
              </ul>
            </div>
          </FadeIn>
        </section>

        <section className="mt-16">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Installation Services</h2>
          </FadeIn>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {installServices.map((service) => (
              <div key={service.title} className="card border border-border p-4">
                <h3 className="text-sm font-semibold text-textDark">{service.title}</h3>
                <p className="mt-2 text-xs text-textLight">{service.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <FadeIn>
            <div className="rounded-2xl border border-border bg-primary/10 p-8 text-center">
              <h2 className="text-2xl font-bold text-textDark">Need Repair or Service? Contact us now!</h2>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a
                  href={whatsappLink('Hi, I want to book service')}
                  className="btn-whatsapp"
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon className="mr-2 h-4 w-4" />
                  Book Service on WhatsApp
                </a>
                <a href={phoneLink} className="btn-secondary">
                  <PhoneIcon className="mr-2 h-4 w-4" />
                  Call Us Now
                </a>
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}

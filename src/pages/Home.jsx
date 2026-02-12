import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn.jsx';
import InstagramGallery from '../components/InstagramGallery.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ReviewCard from '../components/ReviewCard.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import SEO from '../components/SEO.jsx';
import { products } from '../data/products.js';
import { homeInstagram } from '../data/instagram.js';
import { reviews } from '../data/reviews.js';
import { servicesOverview, whyChoose } from '../data/services.js';
import { MapIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons.jsx';
import { phoneLink, siteInfo, whatsappLink } from '../data/site.js';

export default function Home() {
  const featured = products.slice(0, 8);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <SEO />

      <section className="gradient-hero">
        <div className="container-shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div className="space-y-6">
              <span className="badge bg-secondary/10 text-secondary">Rajgarh's Trusted Mobile Destination</span>
              <h1 className="text-3xl font-bold leading-tight text-textDark sm:text-4xl lg:text-5xl">
                Rajgarh's Trusted Mobile Destination
              </h1>
              <p className="text-base text-textLight">
                Latest Smartphones | Genuine Accessories | Expert Repairs
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="btn-primary">Shop Now</a>
                <a
                  href={whatsappLink('Hi Kiran Copper House, I need help with')}
                  className="btn-secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact Us
                </a>
              </div>
              <div className="text-sm text-textLight">
                <strong>Owned by Lucky Jain</strong> - Serving Rajgarh Community
              </div>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="relative">
              <img
                src="/images/hero-placeholder.svg"
                alt="Kiran Copper House mobile shop interior in Rajgarh Dhar"
                className="w-full rounded-2xl object-cover shadow-soft"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 shadow-soft">
                <p className="text-sm font-semibold text-textDark">Best Price • Genuine Products • Expert Repairs</p>
                <p className="text-xs text-textLight">Trusted by 150+ local customers</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="products" className="section-pad">
        <div className="container-shell">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-textDark">Featured Products</h2>
                <p className="mt-2 text-sm text-textLight">Top picks this week in Rajgarh.</p>
              </div>
              <Link to="/products" className="btn-secondary">View All Products</Link>
            </div>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <FadeIn key={product.id} delay={index * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Services Overview</h2>
            <p className="mt-2 text-sm text-textLight">Everything you need for phones, accessories & repairs.</p>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesOverview.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.05}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Why Choose Us</h2>
            <p className="mt-2 text-sm text-textLight">We go beyond selling phones — we build trust.</p>
          </FadeIn>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05}>
                <div className="card border border-border p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-textDark">{item.title}</h3>
                  <p className="mt-2 text-sm text-textLight">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-textDark">Follow Our Latest Updates</h2>
                <p className="mt-2 text-sm text-textLight">New phone launches, offers, and customer stories.</p>
              </div>
              <a
                href="https://www.instagram.com/kiran.copper.house"
                className="btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                Follow Us on Instagram
              </a>
            </div>
          </FadeIn>
          <div className="mt-10">
            <InstagramGallery items={homeInstagram} />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <FadeIn>
            <h2 className="text-2xl font-bold text-textDark">Customer Reviews</h2>
            <p className="mt-2 text-sm text-textLight">Real feedback from Rajgarh customers.</p>
          </FadeIn>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-2"
            >
              <ReviewCard review={reviews[current]} />
            </motion.div>
            <div className="grid gap-4">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full ${index === current ? 'bg-primary' : 'bg-slate-300'}`}
                onClick={() => setCurrent(index)}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <FadeIn>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Kiran Copper House Location"
                src={siteInfo.mapEmbed}
                className="h-[400px] w-full"
                loading="lazy"
              />
            </div>
          </FadeIn>
          <FadeIn>
            <div className="card border border-border p-6">
              <h3 className="text-lg font-semibold text-textDark">Visit Us in Rajgarh</h3>
              <p className="mt-3 text-sm text-textLight">{siteInfo.addressLine}, {siteInfo.landmark}, {siteInfo.city}</p>
              <p className="mt-2 text-sm text-textLight">Hours: {siteInfo.hours}</p>
              <div className="mt-6 grid gap-3">
                <a href={phoneLink} className="btn-secondary">
                  <PhoneIcon className="mr-2 h-4 w-4" />
                  Call {siteInfo.phone}
                </a>
                <a
                  href={whatsappLink('Hi Kiran Copper House, I need help with')}
                  className="btn-whatsapp"
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon className="mr-2 h-4 w-4" />
                  WhatsApp Chat
                </a>
                <a href={siteInfo.mapDirections} className="btn-secondary" target="_blank" rel="noreferrer">
                  <MapIcon className="mr-2 h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}





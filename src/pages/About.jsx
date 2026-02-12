import SEO from '../components/SEO.jsx';
import FadeIn from '../components/FadeIn.jsx';

export default function About() {
  return (
    <div className="section-pad">
      <SEO title="About" description="About Kiran Copper House Mobile Shop and owner Lucky Jain." />
      <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <FadeIn>
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-textDark">About Kiran Copper House</h1>
            <p className="text-sm text-textLight">
              Kiran Copper House Mobile Shop has been Rajgarh's trusted destination for all mobile phone needs. Located in
              the heart of Rajgarh, Dhar, we specialize in providing the latest smartphones, genuine accessories, and
              reliable repair services to our valued customers.
            </p>
            <p className="text-sm text-textLight">
              What started as a vision to bring quality mobile technology to Rajgarh has grown into a community hub for
              tech enthusiasts and everyday users alike. We pride ourselves on offering authentic products at competitive
              prices, backed by personalized service that puts customers first.
            </p>
            <p className="text-sm text-textLight">
              Our commitment extends beyond just selling phones. We're here to guide you in choosing the right device,
              protect your investment with quality accessories, and keep your technology running smoothly with expert
              repair services. Every customer walks in as a visitor and leaves as part of the Kiran Copper House family.
            </p>
            <div className="card border border-border p-6">
              <h2 className="text-lg font-semibold text-textDark">Our Shop Offers</h2>
              <ul className="mt-3 grid gap-2 text-sm text-textLight">
                <li>• Wide range of smartphones from budget to flagship</li>
                <li>• Genuine accessories from trusted brands</li>
                <li>• Professional repair services with warranty</li>
                <li>• Trade-in and exchange programs</li>
                <li>• EMI facilities for easy purchases</li>
                <li>• Post-sale support and guidance</li>
              </ul>
            </div>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="space-y-6">
            <img
              src="/images/owner.png"
              alt="Lucky Jain, owner of Kiran Copper House Mobile Shop, Rajgarh"
              className="w-full rounded-2xl object-cover shadow-soft"
              loading="lazy"
            />
            <div className="card border border-border p-6">
              <h2 className="text-lg font-semibold text-textDark">About Lucky Jain (Owner)</h2>
              <p className="mt-3 text-sm text-textLight">
                Lucky Jain is a passionate tech enthusiast and proud Rajgarh native dedicated to serving his community
                through technology and innovation.
              </p>
              <p className="mt-3 text-sm text-textLight">
                As the owner of Kiran Copper House Mobile Shop, Lucky brings extensive experience in the mobile retail
                industry, combined with a deep understanding of customer needs and the latest technology trends. His
                hands-on approach means he's often found in the shop, personally helping customers find the perfect device
                or solving technical issues.
              </p>
              <p className="mt-3 text-sm text-textLight">
                Beyond running the shop, Lucky is a well-known digital creator and community builder in Rajgarh. Through
                his popular Instagram page @rajgarh.the.city.of.pilgrim with over 37,000 followers, he showcases the
                beauty, culture, heritage, and vibrant business ecosystem of Rajgarh.
              </p>
              <p className="mt-3 text-sm text-textLight">
                Lucky's philosophy is simple: treat every customer like family, provide honest advice over quick sales,
                and build trust through consistent quality and service.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="container-shell mt-16 grid gap-8 md:grid-cols-2">
        <FadeIn>
          <div className="card border border-border p-6">
            <h3 className="text-lg font-semibold text-textDark">Our Mission</h3>
            <ul className="mt-3 grid gap-2 text-sm text-textLight">
              <li>• Provide 100% genuine mobile products at honest, competitive prices</li>
              <li>• Deliver exceptional, personalized customer service</li>
              <li>• Build long-term relationships with our community</li>
              <li>• Stay updated with latest technology trends and offerings</li>
              <li>• Make technology accessible and affordable for everyone</li>
            </ul>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="card border border-border p-6">
            <h3 className="text-lg font-semibold text-textDark">Our Values</h3>
            <ul className="mt-3 grid gap-2 text-sm text-textLight">
              <li>• Authenticity: Only genuine products, always</li>
              <li>• Customer First: Your satisfaction is our success</li>
              <li>• Community Trust: Earned through consistent quality</li>
              <li>• Innovation: Staying ahead in mobile technology</li>
              <li>• Transparency: Honest pricing and advice</li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}


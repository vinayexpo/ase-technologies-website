import type { ComponentType, SVGProps } from "react";
import {
  CartIcon,
  CodeIcon,
  EditPencilIcon,
  GraduationCapIcon,
  GlobeIcon,
  HealthcareIcon,
  HospitalIcon,
  MailIcon,
  OrganicFoodIcon,
  RealEstateIcon,
  SearchIcon,
  ThreeStarsIcon,
  WhatsappIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Container } from "@/components/ui/container";

type ServiceIcon = ComponentType<SVGProps<SVGSVGElement>>;
type ServiceItem = { title: string; description: string; href: string; icon: ServiceIcon };
type ServiceGroup = { id: string; label: string; eyebrow: string; items: ServiceItem[]; countLabel?: string };

const serviceGroups: ServiceGroup[] = [
  {
    id: "digital-services",
    label: "Digital",
    eyebrow: "Digital services",
    items: [
      { title: "Search Engine Optimization", description: "Improve search visibility with technical SEO, useful content and strategies built around customer intent.", href: "/search-engine-optimization.html", icon: SearchIcon },
      { title: "Answer Engine Optimization", description: "Make clear, useful answers easier for people and answer engines to discover.", href: "/answer-engine-optimization.html", icon: SearchIcon },
      { title: "Generative Engine Optimization", description: "Make your expertise and supporting content clear to generative search systems.", href: "/generative-engine-optimization.html", icon: GlobeIcon },
      { title: "Application Maintenance", description: "Keep business applications reliable, secure and up to date as your needs evolve.", href: "/service-detail.html?service=application-maintenance", icon: CodeIcon },
      { title: "Marketplace Management", description: "Organize product listings, store operations and customer experience across online marketplaces.", href: "/service-detail.html?service=marketplace-management", icon: CartIcon },
      { title: "Social Media Management", description: "Plan channels, publish consistently and respond to your community with a clear brand voice.", href: "/social-media-marketing.html", icon: ThreeStarsIcon },
    ],
  },
  {
    id: "saas-products",
    label: "SaaS Products",
    eyebrow: "SaaS products",
    countLabel: "products",
    items: [
      { title: "School Management System", description: "Admissions, attendance, fees and family updates in one education workspace.", href: "/saas-products.html#smarteduconnect", icon: GraduationCapIcon },
      { title: "AI WhatsApp Automation", description: "Helpful replies, follow-ups and booking workflows for your team.", href: "/saas-products.html#ai-whatsapp-automation", icon: WhatsappIcon },
      { title: "Hospital Management", description: "Patient records, wards and billing workflows in a connected system.", href: "/saas-products.html#hospital-management", icon: HospitalIcon },
      { title: "Real Estate CRM", description: "Property listings, buyer enquiries, site visits and follow-ups.", href: "/saas-products.html#eswari-connects", icon: RealEstateIcon },
      { title: "Clinic Management", description: "Appointments, records and patient follow-ups in one place.", href: "/saas-products.html#clinic-management", icon: HealthcareIcon },
      { title: "Ecommerce", description: "Storefronts, checkout and order management for online retailers.", href: "/saas-products.html#ecommerce-software", icon: CartIcon },
      { title: "Restaurant Management", description: "Menus, table service and kitchen orders in a coordinated workflow.", href: "/saas-products.html#restaurant-management", icon: OrganicFoodIcon },
      { title: "Custom Web and Mobile", description: "Purpose-built software shaped around your team’s workflow.", href: "/saas-products.html#custom-web-mobile", icon: CodeIcon },
    ],
  },
  {
    id: "marketing-services",
    label: "Marketing",
    eyebrow: "Marketing services",
    items: [
      { title: "Social Media Marketing", description: "Build an engaged audience with channel strategy, creative and ongoing community care.", href: "/social-media-marketing.html", icon: ThreeStarsIcon },
      { title: "Paid Advertising", description: "Plan Google and Meta campaigns with clear objectives, tracking and reporting.", href: "/paid-advertising.html", icon: SearchIcon },
      { title: "Search Engine Marketing", description: "Reach high-intent customers through carefully managed paid search campaigns.", href: "/paid-advertising.html", icon: SearchIcon },
      { title: "Reputation Marketing", description: "Strengthen trust by monitoring feedback and supporting a consistent customer experience.", href: "/service-detail.html?service=reputation-marketing", icon: GlobeIcon },
      { title: "Ecommerce Marketing", description: "Connect product discovery, campaigns and conversion into a measurable growth plan.", href: "/service-detail.html?service=ecommerce-marketing", icon: CartIcon },
      { title: "WhatsApp Marketing", description: "Use helpful, permission-based conversations for updates, enquiries and customer support.", href: "/service-detail.html?service=whatsapp-marketing", icon: WhatsappIcon },
      { title: "Real Estate Marketing", description: "Attract prospective buyers and keep property enquiries moving toward a site visit.", href: "/service-detail.html?service=real-estate-marketing", icon: HealthcareIcon },
      { title: "LinkedIn Marketing", description: "Build professional visibility and reach decision-makers with relevant content.", href: "/social-media-marketing.html", icon: GlobeIcon },
      { title: "Email Marketing", description: "Send useful, well-targeted messages that nurture leads and support retention.", href: "/service-detail.html?service=email-marketing", icon: MailIcon },
      { title: "Local Business Marketing", description: "Help nearby customers find, trust and choose your business.", href: "/service-detail.html?service=local-business-marketing", icon: GlobeIcon },
      { title: "Content Marketing", description: "Create valuable articles, stories and resources that build authority over time.", href: "/content-marketing.html", icon: EditPencilIcon },
    ],
  },
  {
    id: "design-services",
    label: "Design",
    eyebrow: "Design services",
    items: [
      { title: "Packaging Design", description: "Make products stand out with packaging that balances clarity, identity and function.", href: "/service-detail.html?service=packaging-design", icon: CartIcon },
      { title: "Website Design & Development", description: "Create responsive, accessible websites shaped around your customers and business goals.", href: "/website-designing.html", icon: CodeIcon },
      { title: "Graphic Designing", description: "Build a consistent visual identity across brand, campaign and everyday business assets.", href: "/graphic-designing.html", icon: EditPencilIcon },
      { title: "Video Editing", description: "Turn raw footage into clear, polished stories for campaigns and social channels.", href: "/service-detail.html?service=video-editing", icon: ThreeStarsIcon },
    ],
  },
  {
    id: "branding-services",
    label: "Branding",
    eyebrow: "Branding services",
    items: [
      { title: "Branding", description: "Define a distinctive position, voice and visual system your team can use consistently.", href: "/graphic-designing.html", icon: GlobeIcon },
    ],
  },
];

export function AllServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader ctaHref="/start-project.html" />
      <main className="all-services-page">
        <section className="all-services-hero">
          <Container>
            <div className="all-services-hero-content">
              <p className="all-services-eyebrow">ASE Technologies</p>
              <h1>Our services</h1>
              <p>Digital marketing, design and software to help your business grow.</p>
              <a href="/start-project.html" className="all-services-cta">Start a project <span aria-hidden="true">→</span></a>
            </div>
          </Container>
        </section>

        <div className="all-services-directory">
          <Container>
            <nav className="all-services-category-nav" aria-label="Browse service categories">
              <p>Browse categories</p>
              {serviceGroups.map((group) => <a key={group.id} href={`#${group.id}`}>{group.label}</a>)}
            </nav>
            <div className="all-services-category-content">
              {serviceGroups.map((group) => (
                <section className="all-services-group" id={group.id} key={group.id}>
                  <div className="all-services-group-heading">
                    <h2>{group.eyebrow}</h2>
                    <span>{group.items.length} {group.countLabel ?? "services"}</span>
                  </div>
                  <div className="all-services-card-grid">
                    {group.items.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <Reveal key={item.title} delay={(index % 2) * 65} className="all-services-card-reveal">
                          <a className="all-services-card" href={item.href}>
                            <span className="all-services-card-icon"><Icon aria-hidden="true" /></span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <span className="all-services-card-link">Explore service <span aria-hidden="true">↗</span></span>
                          </a>
                        </Reveal>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </Container>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

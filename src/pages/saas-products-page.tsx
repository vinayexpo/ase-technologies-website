import {
  CartIcon,
  CodeIcon,
  GraduationCapIcon,
  HealthcareIcon,
  HospitalIcon,
  OrganicFoodIcon,
  RealEstateIcon,
  WhatsappIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Container } from "@/components/ui/container";

const products = [
  {
    id: "eswari-connects",
    icon: RealEstateIcon,
    category: "REAL-ESTATE CRM",
    name: "Eswari Connects",
    description:
      "Keep property enquiries, team assignments, projects and follow-ups together, from first contact through closure.",
    highlights: ["Lead capture", "Project inventory", "Follow-up tracking"],
  },
  {
    id: "smarteduconnect",
    icon: GraduationCapIcon,
    category: "EDUCATION ERP",
    name: "SmartEduConnect",
    description:
      "Coordinate everyday school operations in one workspace, connecting administrators, staff and families.",
    highlights: ["Admissions and attendance", "Fees and exams", "Parent updates"],
  },
  {
    id: "ai-whatsapp-automation",
    icon: WhatsappIcon,
    category: "CUSTOMER COMMUNICATION",
    name: "AI WhatsApp Automation",
    description:
      "Permission-aware messaging and response workflows that connect customer questions with timely next steps.",
    highlights: ["Helpful replies", "Smart follow-ups", "Booking workflows"],
  },
  {
    id: "hospital-management",
    icon: HospitalIcon,
    category: "HEALTHCARE OPERATIONS",
    name: "Hospital Management",
    description:
      "Coordinate patient records, appointments, ward workflows and billing around hospital operations.",
    highlights: ["Patient records", "Ward workflows", "Billing coordination"],
  },
  {
    id: "clinic-management",
    icon: HealthcareIcon,
    category: "PATIENT CARE",
    name: "Clinic Management",
    description:
      "Bring scheduling, patient details and follow-ups together for smoother day-to-day clinic operations.",
    highlights: ["Appointment scheduling", "Patient records", "Follow-ups"],
  },
  {
    id: "ecommerce-software",
    icon: CartIcon,
    category: "ONLINE RETAIL",
    name: "Ecommerce",
    description:
      "Connect product discovery, storefront, checkout and orders in an online shopping experience.",
    highlights: ["Product catalogue", "Secure checkout", "Order management"],
  },
  {
    id: "restaurant-management",
    icon: OrganicFoodIcon,
    category: "HOSPITALITY",
    name: "Restaurant Management",
    description:
      "Coordinate menus, table service and kitchen orders to support the daily flow of a restaurant.",
    highlights: ["Menus and tables", "Kitchen orders", "Service workflows"],
  },
  {
    id: "custom-web-mobile",
    icon: CodeIcon,
    category: "CUSTOM SOFTWARE",
    name: "Custom Web and Mobile",
    description:
      "Build a digital product, portal or mobile experience designed around a specific business process.",
    highlights: ["Web applications", "Mobile experiences", "Workflow integrations"],
  },
];

export function SaasProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader ctaHref="/start-project.html" />
      <main className="saas-clean-page">
        <section className="saas-clean-hero">
          <Container>
            <div className="saas-clean-hero-content">
              <p className="saas-clean-eyebrow"><span /> ASE SOFTWARE</p>
              <h1>Useful software for<br /><span>teams with real work to do.</span></h1>
              <p>
                Explore eight focused products and software solutions for education,
                real estate, healthcare, hospitality and growing businesses.
              </p>
              <a href="#platforms" className="saas-clean-text-link">
                Explore all products <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Container>
        </section>

        <section className="saas-clean-platforms" id="platforms">
          <Container>
            <div className="saas-clean-section-heading">
              <p className="saas-clean-eyebrow"><span /> PRODUCTS AND SOFTWARE</p>
              <h2>One catalog.<br /><span>Eight ways to work smarter.</span></h2>
              <p>Choose a focused platform or talk with us about a solution shaped around your workflow.</p>
            </div>
            <div className="saas-product-catalog">
              {products.map((product, index) => {
                const Icon = product.icon;
                return (
                  <Reveal key={product.id} delay={(index % 3) * 70}>
                    <article id={product.id} className="saas-product-card scroll-mt-24">
                      <span className="saas-product-icon"><Icon aria-hidden="true" /></span>
                      <p className="saas-product-category">{product.category}</p>
                      <h3>{product.name}</h3>
                      <p className="saas-product-description">{product.description}</p>
                      <ul className="saas-product-highlights">
                        {product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                      <a href="/start-project.html" className="saas-product-link">
                        Discuss this solution <span aria-hidden="true">→</span>
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="saas-clean-cta-section">
          <Container>
            <Reveal>
              <div className="saas-clean-cta">
                <div>
                  <p className="saas-clean-eyebrow"><span /> FIND YOUR FIT</p>
                  <h2>Have a workflow in mind?<br /><span>Let’s find the right solution.</span></h2>
                  <p>Tell us what your team needs to manage. We’ll help identify the right starting point and arrange a walkthrough.</p>
                </div>
                <a href="/start-project.html">Talk with our team <span aria-hidden="true">→</span></a>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

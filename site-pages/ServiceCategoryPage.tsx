
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  MapPin,
} from "lucide-react";
import { notFound } from "next/navigation";

const serviceData: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    services: string[];
    benefits: string[];
  }
> = {
  electrician: {
    title: "Electrician Services",
    subtitle: "Reliable electrical help at your doorstep.",
    description:
      "Find professionals for everyday electrical repairs, installations and maintenance.",
    services: [
      "Fan installation and repair",
      "Light installation",
      "Switch and socket repair",
      "MCB troubleshooting",
      "Electrical inspection",
      "Minor wiring repairs",
    ],
    benefits: [
      "Experienced professionals",
      "Transparent service estimates",
      "Convenient booking",
    ],
  },

  plumber: {
    title: "Plumber Services",
    subtitle: "Get your plumbing problems sorted.",
    description:
      "Find professionals for bathroom, kitchen and household plumbing requirements.",
    services: [
      "Tap repair and installation",
      "Pipe leakage repair",
      "Drain blockage assistance",
      "Washbasin repair",
      "Shower installation",
      "Toilet repair",
    ],
    benefits: [
      "Skilled plumbing professionals",
      "Clear pricing before work",
      "Convenient scheduling",
    ],
  },

  "home-cleaning": {
    title: "Home Cleaning Services",
    subtitle: "Make your home feel fresh again.",
    description:
      "Explore cleaning services for apartments, independent homes and individual rooms.",
    services: [
      "Full home cleaning",
      "Bathroom deep cleaning",
      "Kitchen deep cleaning",
      "Bedroom cleaning",
      "Move-in cleaning",
      "Move-out cleaning",
    ],
    benefits: [
      "Flexible cleaning packages",
      "Clear service scope",
      "Convenient scheduling",
    ],
  },

  "maid-services": {
    title: "Maid Services",
    subtitle: "Household assistance made simpler.",
    description:
      "Explore options for recurring household assistance with clear duties and schedules.",
    services: [
      "Daily sweeping and mopping",
      "Utensil washing",
      "Household cleaning",
      "Part-time assistance",
      "Weekly assistance",
      "Monthly arrangements",
    ],
    benefits: [
      "Discuss duties in advance",
      "Flexible schedules",
      "Clear service arrangements",
    ],
  },

  driver: {
    title: "Driver Services",
    subtitle: "Find driving assistance when you need it.",
    description:
      "Explore hourly, full-day and scheduled driver service options.",
    services: [
      "Hourly driver",
      "Full-day driver",
      "Outstation driver",
      "Scheduled driver",
      "Personal driving assistance",
    ],
    benefits: [
      "Appropriate licence checks",
      "Clear trip arrangements",
      "Flexible scheduling",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(serviceData).map((category) => ({ category }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = serviceData[category];

  if (!data) {
    notFound();
  }

  return (
    <main className="service-page">
      {/* TOP BAR */}
      <div className="service-page-top">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <span className="service-location">
          <MapPin size={16} />
          Lucknow, Uttar Pradesh
        </span>
      </div>

      {/* HERO */}
      <section className="service-hero">
        <div className="service-hero-content">
          <span className="eyebrow">DOORHELP SERVICES</span>

          <h1>{data.title}</h1>

          <h2>{data.subtitle}</h2>

          <p>{data.description}</p>

          <a href="#available-services" className="service-main-btn">
            Explore Services
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="service-hero-card">
          <ShieldCheck size={65} />

          <h3>Help at Your Doorstep.</h3>

          <p>Find the right professional for your home.</p>
        </div>
      </section>

      {/* SERVICE OPTIONS */}
      <section
        className="available-services"
        id="available-services"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>Choose the service you need</h2>
            <p>Explore the available service options.</p>
          </div>
        </div>

        <div className="available-service-grid">
          {data.services.map((service) => (
            <article
              className="available-service-card"
              key={service}
            >
              <div className="available-service-icon">
                <CheckCircle2 size={23} />
              </div>

              <h3>{service}</h3>

              <p>
                Request a service estimate from DoorHelp.
              </p>

              <a href="#service-information">
                Learn more <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section
        className="service-information"
        id="service-information"
      >
        <span className="eyebrow">THE DOORHELP EXPERIENCE</span>

        <h2>Why choose DoorHelp?</h2>

        <div className="service-benefits">
          {data.benefits.map((benefit) => (
            <div key={benefit}>
              <CheckCircle2 size={20} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="service-note">
          <Clock size={22} />

          <div>
            <strong>Choose a convenient time</strong>

            <p>
              Booking and availability will be confirmed during
              the request process.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="service-footer">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} />
          Return to DoorHelp
        </Link>

        <p>© 2026 DoorHelp. Help at Your Doorstep.</p>
      </footer>
    </main>
  );
}

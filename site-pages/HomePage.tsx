
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Search,
  Zap,
  Wrench,
  Sparkles,
  House,
  CarFront,
  ShieldCheck,
  Clock3,
  Star,
  CheckCircle2,
  Users,
  Headset,
  BadgeCheck,
  CalendarDays,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Electrician",
    description: "Electrical repairs, installations and maintenance at your doorstep.",
    slug: "electrician",
    icon: Zap,
    color: "blue",
  },
  {
    number: "02",
    title: "Plumber",
    description: "Get help with leaking taps, pipes, fittings and water problems.",
    slug: "plumber",
    icon: Wrench,
    color: "orange",
  },
  {
    number: "03",
    title: "Home Cleaning",
    description: "Make your home fresh, clean and comfortable.",
    slug: "home-cleaning",
    icon: Sparkles,
    color: "green",
  },
  {
    number: "04",
    title: "Maid Services",
    description: "Find household assistance for your everyday needs.",
    slug: "maid-services",
    icon: House,
    color: "purple",
  },
  {
    number: "05",
    title: "Driver",
    description: "Find drivers for your personal and travel requirements.",
    slug: "driver",
    icon: CarFront,
    color: "blue",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trust-focused approach",
    description:
      "We aim to make finding home service professionals more transparent.",
  },
  {
    icon: Clock3,
    title: "Convenient booking",
    description:
      "Request services and manage your booking in one convenient place.",
  },
  {
    icon: Headset,
    title: "Customer support",
    description:
      "Get assistance when you need help with a service request.",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose a service",
    description: "Select the home service you need from our categories.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Request a booking",
    description: "Share your details and preferred service schedule.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Get help at home",
    description: "Coordinate with the service professional for your booking.",
  },
];

export default function HomePage() {
  const handleServiceChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedService = event.target.value;

    if (selectedService) {
      window.location.href = `/services/${selectedService}`;
    }
  };

  return (
    <main className="home-page">
      {/* HEADER */}
      <header className="site-header">
        <div className="container navbar">
          <Link href="/" className="brand">
            <span className="brand-mark">
              <House size={23} strokeWidth={2.4} />
            </span>
            <span className="brand-name">
              Door<span>Help</span>
            </span>
          </Link>

          <nav className="nav-links">
            <Link href="/" className="nav-active">
              Home
            </Link>
            <a href="#services">Services</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About Us</a>
          </nav>

          <div className="nav-actions">
            <Link href="/login" className="provider-nav-link">Log in</Link>
            <Link href="/register" className="provider-nav-link">Sign up</Link>
            <Link href="/provider/register" className="provider-nav-link">
              Become a Provider
            </Link>

            <Link href="/booking" className="btn-primary nav-book-btn">
              Book Now <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR HOME SERVICE PARTNER
            </div>

            <h1>
              Home services,
              <br />
              made <span>simple.</span>
            </h1>

            <p className="hero-description">
              From everyday repairs to household assistance, find the help
              you need with DoorHelp. Convenient services, right at your
              doorstep.
            </p>

            <div className="hero-location">
              <MapPin size={18} />
              <span>Currently launching in Lucknow, Uttar Pradesh</span>
            </div>

            <div className="hero-buttons">
              <Link href="/booking" className="btn-primary btn-large">
                Book a Service
                <ArrowRight size={19} />
              </Link>

              <a href="#services" className="btn-outline btn-large">
                Explore Services
              </a>
            </div>

            <div className="hero-assurance">
              <div>
                <ShieldCheck size={19} />
                Trust-focused approach
              </div>
              <div>
                <Clock3 size={19} />
                Convenient requests
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-photo">
              <div className="hero-photo-overlay"></div>

              <div className="hero-photo-label">
                <span className="photo-label-icon">
                  <House size={20} />
                </span>
                <div>
                  <strong>DoorHelp</strong>
                  <span>Help at Your Doorstep.</span>
                </div>
              </div>
            </div>

            <div className="hero-info-card">
              <div className="hero-info-icon">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <strong>Your home, our priority.</strong>
                <span>Everyday help made convenient.</span>
              </div>
            </div>

            <div className="hero-blue-shape"></div>
          </div>
        </div>
      </section>

      {/* QUICK SEARCH */}
      <section className="quick-search-wrap">
        <div className="container">
          <div className="quick-search">
            <div className="quick-search-copy">
              <div className="quick-search-icon">
                <Search size={22} />
              </div>
              <div>
                <strong>What service do you need?</strong>
                <span>Choose a category to get started.</span>
              </div>
            </div>

            <div className="quick-search-field">
              <select
                aria-label="Select a service"
                defaultValue=""
                onChange={handleServiceChange}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>

              <Link href="/booking" className="search-submit">
                Find Service <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding services-section" id="services">
        <div className="container">
          <div className="section-topline">
            <span className="section-kicker">WHAT WE OFFER</span>
            <span className="section-index">01 / SERVICES</span>
          </div>

          <div className="section-heading">
            <h2>
              Everything your home needs,
              <br />
              <span>in one place.</span>
            </h2>
            <p>
              Explore our initial service categories and find the help
              you need for your home.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href={`/services/${service.slug}`}
                  className="service-card"
                  key={service.slug}
                >
                  <div className="service-card-top">
                    <span className="service-number">
                      {service.number}
                    </span>
                    <span className={`service-icon ${service.color}`}>
                      <Icon size={25} />
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="service-card-link">
                    Explore service <ArrowUpRight size={18} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="section-padding how-section"
        id="how-it-works"
      >
        <div className="container">
          <div className="section-topline">
            <span className="section-kicker">SIMPLE PROCESS</span>
            <span className="section-index">02 / HOW IT WORKS</span>
          </div>

          <div className="section-heading">
            <h2>
              Getting help is
              <br />
              <span>easier than ever.</span>
            </h2>
            <p>
              Three simple steps to request the service you need.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div className="step-card" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div className="step-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY DOORHELP */}
      <section
        className="section-padding benefits-section"
        id="about"
      >
        <div className="container benefits-layout">
          <div className="benefits-intro">
            <div className="section-topline">
              <span className="section-kicker">WHY DOORHELP</span>
            </div>

            <h2>
              A smarter way to
              <br />
              manage <span>home services.</span>
            </h2>

            <p>
              DoorHelp aims to connect customers with service
              professionals through a convenient and transparent
              booking experience.
            </p>

            <Link href="/booking" className="btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div className="benefit-card" key={benefit.title}>
                  <div className="benefit-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROVIDER SECTION */}
      <section className="provider-section">
        <div className="container">
          <div className="provider-banner">
            <div className="provider-banner-content">
              <span className="light-kicker">
                GROW WITH DOORHELP
              </span>

              <h2>
                Are you a service
                <br />
                professional?
              </h2>

              <p>
                Connect with customers, showcase your services and
                explore opportunities to grow your business.
              </p>

              <Link
                href="/provider/register"
                className="btn-primary btn-large"
              >
                Join as a Service Provider
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="provider-banner-art">
              <div className="provider-art-circle">
                <Users size={70} strokeWidth={1.2} />
              </div>
              <span>YOUR SKILLS. MORE OPPORTUNITIES.</span>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-padding final-cta-section">
        <div className="container final-cta-content">
          <span className="section-kicker">
            HELP AT YOUR DOORSTEP
          </span>

          <h2>Need a helping hand?</h2>

          <p>
            Start with DoorHelp and request the home service you need.
          </p>

          <Link href="/booking" className="btn-primary btn-large">
            Book Your Service
            <ArrowRight size={19} />
          </Link>

          <div className="final-cta-note">
            <BadgeCheck size={17} />
            A convenient way to request everyday home services.
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-mark">
                <House size={22} />
              </span>
              <span className="brand-name">
                Door<span>Help</span>
              </span>
            </Link>

            <p>Help at Your Doorstep.</p>
            <span>
              Making everyday home services simpler.
            </span>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link href="/">Home</Link>
            <a href="#services">Services</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-column">
            <h4>Get Started</h4>
            <Link href="/booking">Book a Service</Link>
            <Link href="/login">Customer login</Link>
            <Link href="/register">Customer sign up</Link>
            <Link href="/provider/register">
              Become a Provider
            </Link>
          </div>

          <div className="footer-location">
            <MapPin size={18} />
            <div>
              <strong>Our Launch City</strong>
              <span>Lucknow, Uttar Pradesh</span>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 DoorHelp. All rights reserved.
          </span>
          <span>Help at Your Doorstep.</span>
        </div>
      </footer>
    </main>
  );
}



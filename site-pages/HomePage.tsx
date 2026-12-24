"use client";

import "../app/workzium.css";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, MapPin, Search, Zap, Wrench, Sparkles,
  House, CarFront, ShieldCheck, Clock3, CheckCircle2, Users,
  Headset, CalendarDays, Menu, X, Star, BadgeCheck, ChevronDown
} from "lucide-react";

const services = [
  { number: "01", title: "Electrician", description: "Repairs, installations and everyday electrical help.", slug: "electrician", icon: Zap },
  { number: "02", title: "Plumber", description: "Leaks, taps, pipes and bathroom repairs.", slug: "plumber", icon: Wrench },
  { number: "03", title: "Home Cleaning", description: "A fresher, more comfortable home.", slug: "home-cleaning", icon: Sparkles },
  { number: "04", title: "Maid Services", description: "Household assistance for everyday needs.", slug: "maid-services", icon: House },
  { number: "05", title: "Driver", description: "Driving support for your personal journeys.", slug: "driver", icon: CarFront },
];

const benefits = [
  { icon: ShieldCheck, title: "Trust-focused", description: "A service experience designed around clarity and customer confidence." },
  { icon: Clock3, title: "Flexible booking", description: "Request help for now or choose a time that suits your schedule." },
  { icon: BadgeCheck, title: "Clear information", description: "Understand your service request before you confirm it." },
  { icon: Headset, title: "Customer support", description: "Get help with booking questions and service-related concerns." },
];

const steps = [
  { icon: Search, title: "Choose a service", description: "Explore the categories and select the task you need." },
  { icon: CalendarDays, title: "Share your details", description: "Add your address and preferred date and time." },
  { icon: CheckCircle2, title: "Manage your booking", description: "Follow booking updates from your customer account." },
];

export default function HomePage() {
  const [selectedService, setSelectedService] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const goToService = () => {
    if (selectedService) window.location.href = `/services/${selectedService}`;
    else window.location.href = "/services";
  };

  return (
    <main className="wz-home">
      <div className="wz-top-strip"><div className="wz-container wz-top-inner"><span><MapPin size={13}/> Currently launching in Lucknow, Uttar Pradesh</span><span>Thoughtful help for your home</span></div></div>
      <header className="wz-header">
        <div className="wz-container wz-nav">
          <Link href="/" className="wz-brand" aria-label="Workzium home">
            <span className="wz-brand-mark"><House size={22} strokeWidth={2.5}/></span>
            <span>Work<span>zium</span></span>
          </Link>
          <button className="wz-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
          <nav className={`wz-nav-links ${mobileOpen ? "is-open" : ""}`}>
            <Link href="/" onClick={() => setMobileOpen(false)} className="active">Home</Link>
            <Link href="/services" onClick={() => setMobileOpen(false)}>Services</Link>
            <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How it works</a>
            <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="/help" onClick={() => setMobileOpen(false)}>Help</Link>
            <div className="wz-mobile-actions"><Link href="/login" className="wz-btn wz-btn-outline">Log in</Link><Link href="/register" className="wz-btn wz-btn-primary">Sign up</Link></div>
          </nav>
          <div className="wz-nav-actions">
            <Link href="/login" className="wz-login">Log in</Link>
            <Link href="/register" className="wz-btn wz-btn-outline">Sign up</Link>
            <Link href="/booking" className="wz-btn wz-btn-primary">Book a service <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </header>

      <section className="wz-hero">
        <div className="wz-container wz-hero-grid">
          <div className="wz-hero-copy">
            <div className="wz-eyebrow"><span/> YOUR HOME. OUR HELP.</div>
            <h1>Your home deserves <em>better care.</em></h1>
            <p className="wz-hero-lead">Find help for everyday home needs—from electrical repairs to cleaning and household assistance—all in one place.</p>
            <div className="wz-hero-location"><MapPin size={17}/><span>Starting in <strong>Lucknow, Uttar Pradesh</strong></span></div>
            <div className="wz-hero-ctas"><Link href="/services" className="wz-btn wz-btn-primary wz-btn-lg">Explore services <ArrowRight size={18}/></Link><Link href="/booking" className="wz-btn wz-btn-soft wz-btn-lg">Book a service</Link></div>
            <div className="wz-hero-points"><span><ShieldCheck size={16}/> Customer-first experience</span><span><Clock3 size={16}/> Flexible scheduling</span></div>
          </div>
          <div className="wz-hero-visual">
            <div className="wz-hero-photo" role="img" aria-label="Bright, welcoming modern living room"/>
            <div className="wz-photo-caption"><span className="wz-caption-icon"><House size={19}/></span><span><strong>Care starts at home</strong><small>Everyday services, made simpler.</small></span></div>
            <div className="wz-floating-card"><span><CheckCircle2 size={22}/></span><div><strong>One place for home services</strong><small>Explore. Request. Manage.</small></div></div>
            <div className="wz-orbit wz-orbit-one"/><div className="wz-orbit wz-orbit-two"/>
          </div>
        </div>
      </section>

      <section className="wz-search-section">
        <div className="wz-container">
          <div className="wz-search-card">
            <div className="wz-search-heading"><span className="wz-search-icon"><Search size={20}/></span><span><strong>What do you need help with?</strong><small>Choose a service to get started.</small></span></div>
            <div className="wz-search-controls">
              <label className="wz-select-wrap"><span className="sr-only">Select a service</span><select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}><option value="">Select a service category</option>{services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select><ChevronDown size={17}/></label>
              <button className="wz-btn wz-btn-primary" onClick={goToService}>Find a service <ArrowRight size={17}/></button>
            </div>
          </div>
        </div>
      </section>

      <section className="wz-section wz-services" id="services">
        <div className="wz-container">
          <div className="wz-section-head"><div><span className="wz-kicker">SERVICES FOR EVERYDAY LIVING</span><h2>What can we help <em>you with?</em></h2><p>Start with the services planned for Workzium's launch.</p></div><Link href="/services" className="wz-text-link">View all services <ArrowRight size={16}/></Link></div>
          <div className="wz-service-grid">{services.map(service => { const Icon = service.icon; return <Link href={`/services/${service.slug}`} className="wz-service-card" key={service.slug}><div className="wz-service-card-top"><span className="wz-service-icon"><Icon size={24}/></span><span className="wz-service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.description}</p><span className="wz-card-link">Explore service <ArrowUpRight size={16}/></span></Link>; })}</div>
          <p className="wz-service-footnote">Service availability may vary by location and provider availability.</p>
        </div>
      </section>

      <section className="wz-section wz-how" id="how-it-works"><div className="wz-container">
        <div className="wz-section-head wz-centered"><div><span className="wz-kicker">A SIMPLE WAY TO GET STARTED</span><h2>Home services in <em>three steps.</em></h2><p>A clear booking journey from choosing a service to managing your request.</p></div></div>
        <div className="wz-steps-grid">{steps.map((step,i)=>{const Icon=step.icon;return <article className="wz-step-card" key={step.title}><span className="wz-step-count">0{i+1}</span><span className="wz-step-icon"><Icon size={25}/></span><h3>{step.title}</h3><p>{step.description}</p></article>})}</div>
      </div></section>

      <section className="wz-section wz-why"><div className="wz-container wz-why-grid">
        <div className="wz-why-copy"><span className="wz-kicker">WHY WORKZIUM</span><h2>A more considered way to manage <em>home services.</em></h2><p>Workzium is being built to make it easier to discover home services, request a booking and keep track of what happens next.</p><Link href="/about" className="wz-btn wz-btn-primary">Get to know us <ArrowRight size={17}/></Link></div>
        <div className="wz-benefit-grid">{benefits.map(b=>{const Icon=b.icon;return <article className="wz-benefit-card" key={b.title}><span><Icon size={22}/></span><h3>{b.title}</h3><p>{b.description}</p></article>})}</div>
      </div></section>

      <section className="wz-provider-section"><div className="wz-container"><div className="wz-provider-banner"><div><span className="wz-kicker wz-kicker-light">GROW WITH WORKZIUM</span><h2>Are you a home-service professional?</h2><p>Explore the opportunity to bring your skills to customers looking for help with their homes.</p><Link href="/provider/register" className="wz-btn wz-btn-white">Join as a provider <ArrowRight size={17}/></Link></div><div className="wz-provider-art"><Users size={72}/><span>YOUR SKILLS. YOUR OPPORTUNITY.</span></div></div></div></section>

      <section className="wz-final-cta"><div className="wz-container"><span className="wz-kicker">YOUR HOME. OUR HELP.</span><h2>Ready to find the help you need?</h2><p>Explore the launch services and start a booking request.</p><Link href="/booking" className="wz-btn wz-btn-primary wz-btn-lg">Get started <ArrowRight size={18}/></Link></div></section>

      <footer className="wz-footer"><div className="wz-container wz-footer-grid">
        <div className="wz-footer-brand"><Link href="/" className="wz-brand"><span className="wz-brand-mark"><House size={21}/></span><span>Work<span>zium</span></span></Link><p>Your Home. Our Help.</p><small>Making everyday home services simpler.</small></div>
        <div><h4>Explore</h4><Link href="/">Home</Link><Link href="/services">Services</Link><Link href="/about">About us</Link></div>
        <div><h4>Customer</h4><Link href="/booking">Book a service</Link><Link href="/login">Log in</Link><Link href="/register">Create account</Link><Link href="/customer/dashboard">My dashboard</Link></div>
        <div><h4>Get in touch</h4><Link href="/help">Help & support</Link><span className="wz-footer-location"><MapPin size={15}/> Lucknow, Uttar Pradesh</span></div>
      </div><div className="wz-container wz-footer-bottom"><span>© {new Date().getFullYear()} Workzium. All rights reserved.</span><span>Your Home. Our Help.</span></div></footer>
    </main>
  );
}

import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import taiLogo from "../assets/tai-crane-logo-transparent.png";
import product1 from "../assets/product/1.png";
import product2 from "../assets/product/2.png";
import product3 from "../assets/product/3.png";
import product4 from "../assets/product/4.png";
import product5 from "../assets/product/5.png";
import product6 from "../assets/product/6.png";
import product7 from "../assets/product/7.png";

export const productImages = [product1, product2, product3, product4, product5, product6, product7];

export const services = [
  {
    slug: "container-loading-unloading",
    title: "Container Loading & Unloading",
    image: product1,
    description:
      "Crane-assisted loading and unloading of shipping containers for logistics yards, warehouses and industrial locations.",
  },
  {
    slug: "crane-rental",
    title: "Crane Rental Services",
    image: product3,
    description:
      "Flexible crane rental support for project-based lifting, loading and heavy material handling requirements.",
  },
  {
    slug: "machinery-loading-unloading",
    title: "Heavy Machinery Loading & Unloading",
    image: product2,
    description:
      "Lifting assistance for industrial machinery and heavy equipment prepared for transportation or relocation.",
  },
  {
    slug: "industrial-equipment-shifting",
    title: "Industrial Equipment Shifting",
    image: product4,
    description:
      "Crane-assisted movement and positioning of equipment at factories, warehouses and project sites.",
  },
  {
    slug: "truck-trailer-loading",
    title: "Truck & Trailer Loading",
    image: product7,
    description:
      "Planned loading and unloading of heavy goods, equipment and materials onto suitable vehicles.",
  },
  {
    slug: "heavy-material-handling",
    title: "Heavy Material Handling",
    image: product5,
    description:
      "Crane services for oversized industrial goods, components and materials based on site requirements.",
  },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="main-header">
      <div className="container nav-inner">
        <a className="brand" href="/">
          <img className="brand-logo" src={taiLogo} alt="TAI Crane Services" />
        </a>
        <nav className={open ? "desktop-nav open" : "desktop-nav"}>
          <a href="/">Home</a>
          <span className="nav-dropdown">
            <a href="/services">
              Services <ChevronDown size={14} />
            </a>
            <span className="dropdown-menu">
              {services.map((s) => (
                <a key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </a>
              ))}
            </span>
          </span>
          <span className="nav-dropdown">
            <a href="/about">
              About Us <ChevronDown size={14} />
            </a>
            <span className="dropdown-menu">
              <a href="/about">Company Overview</a>
              <a href="/equipment">Our Equipment</a>
              <a href="/projects">Our Projects</a>
              <a href="/gallery">Gallery</a>
            </span>
          </span>
          <a href="/equipment">Equipment</a>
          <a href="/fleet">Fleet</a>
          <a href="/industries">Industries</a>
          <a href="/projects">Projects</a>
          <a href="/latest">Latest</a>
          <a className="nav-quote" href="/quote">
            Enquire <ArrowRight size={16} />
          </a>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="/">
            <img className="brand-logo footer-logo" src={taiLogo} alt="TAI Crane Services" />
          </a>
          <p className="footer-copy">
            Crane-assisted lifting, loading, unloading and heavy material handling support for
            businesses and project sites.
          </p>
          <a className="footer-contact" href="mailto:hello@taicraneservices.com">
            hello@taicraneservices.com <ArrowRight size={15} />
          </a>
        </div>
        <div>
          <h4>Quick Links</h4>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/equipment">Equipment</a>
          <a href="/projects">Projects</a>
          <a href="/gallery">Gallery</a>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <a href="tel:+919876543210">
            <Phone size={14} /> +91 98765 43210
          </a>
          <a href="mailto:hello@taicraneservices.com">
            <Mail size={14} /> Email the team
          </a>
          <span className="footer-location">
            <MapPin size={15} /> India · By appointment
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 TAI Crane Services. Demo details to be confirmed.</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  eyebrow,
  title,
  intro,
  image,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section
          className="page-hero"
          style={{ backgroundImage: `linear-gradient(90deg,#142235df,#14223566),url(${image})` }}
        >
          <div className="container">
            <div className="eyebrow light">
              <span className="eyebrow-line" /> {eyebrow}
            </div>
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export function ContentSection({
  title,
  text,
  image,
  reverse = false,
}: {
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
}) {
  return (
    <section className={`content-section container ${reverse ? "reverse" : ""}`}>
      <div className="content-image" style={{ backgroundImage: `url(${image})` }} />
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" /> TAI CRANE SERVICES
        </div>
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="text-link" href="/quote">
          Discuss your requirement <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

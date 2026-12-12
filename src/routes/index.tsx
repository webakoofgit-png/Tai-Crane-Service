import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Clock3,
  Container,
  HardHat,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
  X,
  Zap,
} from "lucide-react";
import taiLogo from "../assets/tai-crane-logo-transparent.png";
import product1 from "../assets/product/1.png";
import product2 from "../assets/product/2.png";
import product3 from "../assets/product/3.png";
import product4 from "../assets/product/4.png";
import product6 from "../assets/product/6.png";
import product7 from "../assets/product/7.png";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Apex Crane Co. | Precision Lifting & Crane Rental" },
      {
        name: "description",
        content:
          "Professional crane rental, container handling and industrial lifting solutions tailored to your project requirements.",
      },
    ],
  }),
});

const img = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const services = [
  {
    n: "01",
    slug: "container-loading-unloading",
    title: "Container Loading & Unloading",
    text: "Controlled container handling for yards, warehouses and project sites.",
    image: product1,
    icon: Container,
    featured: true,
  },
  {
    n: "02",
    slug: "crane-rental",
    title: "Hydraulic Crane Rental",
    text: "Flexible crane rental support planned around your site conditions.",
    image: product3,
    icon: Zap,
  },
  {
    n: "03",
    slug: "machinery-loading-unloading",
    title: "Heavy Machinery Shifting",
    text: "Practical lifting and relocation support for industrial equipment.",
    image: product2,
    icon: Truck,
  },
  {
    n: "04",
    slug: "industrial-equipment-shifting",
    title: "Industrial Equipment Installation",
    text: "Lift planning and on-site placement for critical equipment.",
    image: product4,
    icon: HardHat,
  },
];
const industries = [
  { title: "Logistics & Transportation", image: product1 },
  { title: "Ports & Container Yards", image: product7 },
  { title: "Manufacturing", image: product3 },
  { title: "Construction & Infrastructure", image: product2 },
];
const faqs = [
  [
    "What types of crane services do you provide?",
    "Our team supports container handling, hydraulic crane rental, machinery shifting, truck loading and planned industrial lifting requirements.",
  ],
  [
    "How can I request a crane rental quotation?",
    "Use the enquiry form below or speak with our team on WhatsApp. Sharing the location, load description and preferred date helps us respond accurately.",
  ],
  [
    "What information is needed for a lifting project?",
    "We typically review the load, dimensions, access, lift radius, site conditions, schedule and any special handling requirements before proposing a suitable approach.",
  ],
  [
    "Do crane rental services include operators?",
    "Operator availability depends on the selected equipment and project scope. Tell us what you need and we will confirm the service arrangement.",
  ],
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false),
    [quoteOpen, setQuoteOpen] = useState(false),
    [sent, setSent] = useState(false),
    [activeFaq, setActiveFaq] = useState<number | null>(0),
    [activeIndustry, setActiveIndustry] = useState(0);
  const openQuote = () => {
    setSent(false);
    setQuoteOpen(true);
  };
  return (
    <div className="site-shell">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            <MapPin size={13} /> Serving project sites across India
          </span>
          <div className="utility-links">
            <span>
              <Clock3 size={13} /> Mon–Sat · 08:00–20:00
            </span>
            <a href="tel:+919876543210">
              <Phone size={13} /> +91 98765 43210
            </a>
            <a href="mailto:hello@apexcrane.co">
              <Mail size={13} /> hello@apexcrane.co
            </a>
          </div>
        </div>
      </div>
      <header className="main-header">
        <div className="container nav-inner">
          <a className="brand" href="#top">
            <img className="brand-logo" src={taiLogo} alt="TAI Crane Services" />
          </a>
          <nav className={menuOpen ? "desktop-nav open" : "desktop-nav"}>
            {[
              ["/about", "About"],
              ["/services", "Services"],
              ["/fleet", "Our Fleet"],
              ["/industries", "Industries"],
              ["/projects", "Projects"],
              ["/contact", "Contact"],
            ].map(([href, label]) => {
              return (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              );
            })}
            <button className="nav-quote" onClick={openQuote}>
              Request a quote <ArrowRight size={16} />
            </button>
          </nav>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-grid" />
          <div className="container hero-content">
            <div className="eyebrow light">
              <span className="eyebrow-line" /> Engineering the impossible
            </div>
            <h1>
              HEAVY LOADS.
              <br />
              <em>PRECISION LIFTS.</em>
            </h1>
            <p>
              Professional crane rental, container handling and industrial lifting solutions
              tailored to your project requirements.
            </p>
            <div className="hero-actions">
              <button className="button button-yellow" onClick={openQuote}>
                Request a quote <ArrowRight size={17} />
              </button>
              <a className="button button-outline" href="/fleet">
                Explore our fleet <ChevronRight size={17} />
              </a>
            </div>
            <div className="hero-meta">
              <span>01 — BUILT FOR THE LIFT</span>
              <span className="scroll-cue">
                <span /> Scroll to explore
              </span>
            </div>
          </div>
          <div className="hero-side-label">APEX / 2026</div>
        </section>
        <section className="service-strip">
          <div className="container strip-grid">
            <Strip
              icon={Truck}
              title="Heavy lifting"
              text="Solutions"
              href="/services/crane-rental"
            />
            <Strip
              icon={Container}
              title="Container"
              text="Handling"
              href="/services/container-loading-unloading"
            />
            <Strip
              icon={Zap}
              title="Machinery"
              text="Shifting"
              href="/services/machinery-loading-unloading"
            />
            <Strip icon={ShieldCheck} title="Safety-first" text="Operations" href="/about" />
          </div>
        </section>
        <section className="about section container" id="about">
          <div className="about-visual">
            <div className="about-main-image" />
            <div className="about-detail">
              <span>01</span>
              <strong>
                Trusted on
                <br />
                the ground.
              </strong>
            </div>
            <div className="about-stamp">
              EST.
              <br />
              <b>2026</b>
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> 01 / WHO WE ARE
            </div>
            <h2>
              Strength you
              <br />
              <em>can rely on.</em>
            </h2>
            <p className="lead">
              A lifting partner built around clear planning, capable equipment and calm execution.
            </p>
            <p>
              From a single container move to a complex industrial relocation, Apex Crane Co. helps
              teams make the next lift with confidence. We bring practical site thinking, responsive
              coordination and a safety-minded approach to every brief.
            </p>
            <a className="text-link" href="/about">
              More about Apex <ArrowRight size={16} />
            </a>
            <div className="stats">
              <div>
                <strong>01</strong>
                <span>
                  Clear project
                  <br />
                  coordination
                </span>
              </div>
              <div>
                <strong>
                  24<span>/7</span>
                </strong>
                <span>
                  Responsive
                  <br />
                  support
                </span>
              </div>
              <div>
                <strong>360°</strong>
                <span>
                  Site-aware
                  <br />
                  planning
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="services section-dark" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow light">
                  <span className="eyebrow-line" /> 02 / WHAT WE DO
                </div>
                <h2>
                  Powering <em>every lift.</em>
                </h2>
              </div>
              <p>
                From the first site conversation to the final placement, our services are shaped
                around the job in front of you.
              </p>
            </div>
            <div className="service-grid">
              {services.map((s) => (
                <article
                  key={s.n}
                  className={s.featured ? "service-card featured" : "service-card"}
                  style={{ backgroundImage: `url(${s.image})` }}
                >
                  <div className="card-shade" />
                  <div className="service-card-content">
                    <div className="service-top">
                      <span>{s.n}</span>
                      <s.icon size={24} />
                    </div>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                      <a href={`/services/${s.slug}`}>
                        Explore service <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="fleet section" id="fleet">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> 03 / OUR EQUIPMENT
                </div>
                <h2>
                  Built to handle
                  <br />
                  <em>the heavy.</em>
                </h2>
              </div>
              <p>
                Equipment selection always starts with the site, the load and the plan. Talk to our
                team for verified availability and suitability.
              </p>
            </div>
            <div className="fleet-showcase">
              <div className="fleet-image">
                <div className="fleet-tag">
                  01 <span>/</span> MOBILE HYDRAULIC
                </div>
              </div>
              <div className="fleet-info">
                <span className="fleet-kicker">AVAILABLE FOR ENQUIRY</span>
                <h3>
                  Mobile &amp; hydraulic
                  <br />
                  <em>cranes</em>
                </h3>
                <p>
                  Versatile lifting support for construction, logistics, infrastructure and
                  industrial sites.
                </p>
                <div className="specs">
                  <div>
                    <span>TYPE</span>
                    <strong>Hydraulic</strong>
                  </div>
                  <div>
                    <span>USE</span>
                    <strong>General lifting</strong>
                  </div>
                  <div>
                    <span>STATUS</span>
                    <strong className="status">
                      <CircleDot size={10} /> On request
                    </strong>
                  </div>
                </div>
                <button className="button button-dark" onClick={openQuote}>
                  Check availability <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="fleet-categories">
              <span className="active">01 / Mobile cranes</span>
              <span>02 / Truck mounted</span>
              <span>03 / Material handling</span>
            </div>
          </div>
        </section>
        <section className="industries section-dark" id="industries">
          <div className="container">
            <div className="eyebrow light">
              <span className="eyebrow-line" /> 04 / INDUSTRIES
            </div>
            <div className="industry-layout">
              <div>
                <h2>
                  Supporting industries
                  <br />
                  <em>that move the world.</em>
                </h2>
                <p className="industry-intro">
                  Every industry has a different pressure point. We bring the right conversation and
                  the right lifting approach to each one.
                </p>
                <div className="industry-list">
                  {industries.map((item, i) => (
                    <button
                      key={item.title}
                      className={activeIndustry === i ? "industry-item active" : "industry-item"}
                      onClick={() => setActiveIndustry(i)}
                    >
                      <span>0{i + 1}</span>
                      {item.title}
                      <ArrowRight size={17} />
                    </button>
                  ))}
                </div>
              </div>
              <div
                className="industry-photo"
                style={{ backgroundImage: `url(${industries[activeIndustry].image})` }}
              >
                <span>VIEWING / {String(activeIndustry + 1).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="process section">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> THE APEX METHOD
                </div>
                <h2>
                  Clear steps.
                  <br />
                  <em>Confident lifts.</em>
                </h2>
              </div>
              <p>
                A dependable process keeps decisions visible, timelines clear and every stakeholder
                aligned.
              </p>
            </div>
            <div className="process-line">
              {[
                ["01", "Share your requirement"],
                ["02", "Project assessment"],
                ["03", "Equipment recommendation"],
                ["04", "Quotation & scheduling"],
                ["05", "Service execution"],
              ].map(([n, title], i) => (
                <div className="process-step" key={n}>
                  <span>{n}</span>
                  <div className="process-dot" />
                  <h3>{title}</h3>
                  <p>
                    {
                      [
                        "Tell us what needs moving and where.",
                        "We review the load, access and site conditions.",
                        "We discuss suitable equipment and approach.",
                        "Agree the scope, timing and next steps.",
                        "Our team coordinates the planned operation.",
                      ][i]
                    }
                  </p>
                </div>
              ))}
            </div>
            <button className="button button-yellow centered" onClick={openQuote}>
              Start a conversation <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <section className="projects section-light" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> 05 / OUR WORK
                </div>
                <h2>
                  Real work.
                  <br />
                  <em>Real intent.</em>
                </h2>
              </div>
              <a className="text-link" href="/projects">
                View project enquiries <ArrowRight size={16} />
              </a>
            </div>
            <div className="project-grid">
              <div
                className="project-large project-image"
                style={{ backgroundImage: `url(${product4})` }}
              >
                <div>
                  <span>DEMO PROJECT / 01</span>
                  <h3>
                    Industrial equipment
                    <br />
                    positioning
                  </h3>
                  <p>Illustrative project profile · India</p>
                </div>
              </div>
              <div
                className="project-small project-image"
                style={{ backgroundImage: `url(${product1})` }}
              >
                <div>
                  <span>DEMO PROJECT / 02</span>
                  <h3>Container handling</h3>
                </div>
              </div>
              <div
                className="project-small project-image"
                style={{ backgroundImage: `url(${product6})` }}
              >
                <div>
                  <span>DEMO PROJECT / 03</span>
                  <h3>Construction lifting</h3>
                </div>
              </div>
            </div>
            <p className="demo-note">
              Demo profiles shown for layout only. Client-approved project details will be added
              before launch.
            </p>
          </div>
        </section>
        <section className="safety section-dark">
          <div className="container safety-layout">
            <div className="safety-photo" />
            <div className="safety-copy">
              <div className="eyebrow light">
                <span className="eyebrow-line" /> SAFETY / QUALITY
              </div>
              <h2>
                Every lift begins
                <br />
                <em>with safety.</em>
              </h2>
              <p>
                Good lifting is considered before the machine arrives. Our conversations begin with
                the load, the access, the ground and the people involved.
              </p>
              <div className="checks">
                <span>
                  <Check size={15} /> Equipment inspection
                </span>
                <span>
                  <Check size={15} /> Site assessment
                </span>
                <span>
                  <Check size={15} /> Qualified personnel
                </span>
                <span>
                  <Check size={15} /> Operational planning
                </span>
              </div>
              <a className="text-link light-link" href="/contact">
                Discuss your requirements <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
        <section className="faq section" id="faq">
          <div className="container faq-layout">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> GOOD TO KNOW
              </div>
              <h2>
                Questions,
                <br />
                <em>answered.</em>
              </h2>
              <p>Have a question that is not here? Our team is one message away.</p>
              <a className="text-link" href="/contact">
                Ask the team <ArrowRight size={16} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div className={activeFaq === i ? "faq-row active" : "faq-row"} key={q}>
                  <button onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                    <span>{q}</span>
                    {activeFaq === i ? <X size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {activeFaq === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="cta" id="contact">
          <div className="cta-image" />
          <div className="container cta-content">
            <div className="eyebrow light">
              <span className="eyebrow-line" /> READY WHEN YOU ARE
            </div>
            <h2>
              Have a heavy
              <br />
              <em>lifting requirement?</em>
            </h2>
            <p>Share your project details with our team and discuss a suitable lifting solution.</p>
            <div className="hero-actions">
              <button className="button button-yellow" onClick={openQuote}>
                Request a quote <ArrowRight size={17} />
              </button>
              <a
                className="button button-outline"
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp enquiry <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="#top">
              <img className="brand-logo footer-logo" src={taiLogo} alt="TAI Crane Services" />
            </a>
            <p className="footer-copy">
              Precision lifting and industrial handling support for the work that keeps business
              moving.
            </p>
            <a className="footer-contact" href="mailto:hello@apexcrane.co">
              hello@apexcrane.co <ArrowRight size={15} />
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="/about">About us</a>
            <a href="/services">Services</a>
            <a href="/fleet">Our fleet</a>
            <a href="/industries">Industries</a>
            <a href="/projects">Projects</a>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="tel:+919876543210">+91 98765 43210</a>
            <a href="https://wa.me/919876543210">WhatsApp</a>
            <a href="/quote">Request a quote</a>
            <span className="footer-location">
              <MapPin size={15} /> India · By appointment
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 TAI Crane Services. Demo contact details — to be confirmed.</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
      <a
        className="whatsapp-fab"
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp enquiry"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M16 3.2A12.7 12.7 0 0 0 5 22.2L3.4 28l6-1.6A12.8 12.8 0 1 0 16 3.2Zm0 23.2c-2 0-4-.5-5.7-1.5l-.4-.2-3.5 1 1-3.4-.2-.4A10.5 10.5 0 1 1 16 26.4Zm5.8-7.8c-.3-.2-1.7-.9-2-1s-.5-.2-.7.2c-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-2.3-1.1-3.8-2-5.3-4.5-.4-.7.4-.7 1-2.2.1-.3 0-.5-.1-.7l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.5 5.4 4.8 2 .9 2.7 1 3.7.8.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.3Z"
          />
        </svg>
      </a>
      {quoteOpen && (
        <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}>
          <div className="quote-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setQuoteOpen(false)}>
              <X size={20} />
            </button>
            {sent ? (
              <div className="success-state">
                <div className="success-icon">
                  <Check />
                </div>
                <h2>Thank you.</h2>
                <p>Your enquiry is ready for our team. We will get back to you shortly.</p>
                <button className="button button-dark" onClick={() => setQuoteOpen(false)}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="eyebrow">
                  <span className="eyebrow-line" /> ENQUIRY / 01
                </div>
                <h2>
                  Let’s plan
                  <br />
                  <em>the next lift.</em>
                </h2>
                <p className="modal-intro">
                  Tell us a little about the job. No technical jargon required.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="form-row">
                    <label>
                      Full name
                      <input required placeholder="Your name" />
                    </label>
                    <label>
                      Company name
                      <input placeholder="Company" />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      Phone number
                      <input required type="tel" placeholder="+91" />
                    </label>
                    <label>
                      Email address
                      <input required type="email" placeholder="you@company.com" />
                    </label>
                  </div>
                  <label>
                    What do you need help with?
                    <select defaultValue="">
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Container loading & unloading</option>
                      <option>Crane rental</option>
                      <option>Heavy machinery shifting</option>
                      <option>Industrial lifting</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label>
                    Project location
                    <textarea
                      placeholder="Tell us where the work is happening and anything else we should know."
                      rows={3}
                    />
                  </label>
                  <button className="button button-yellow form-submit" type="submit">
                    Send enquiry <ArrowRight size={17} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
function Strip({
  icon: Icon,
  title,
  text,
  href,
}: {
  icon: typeof Truck;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <a className="strip-item" href={href}>
      <Icon size={25} />
      <span>
        <strong>{title}</strong>
        {text}
      </span>
      <ArrowRight size={15} />
    </a>
  );
}

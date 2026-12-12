import { ArrowRight, Check, ClipboardCheck, MapPin } from "lucide-react";
import { PageShell } from "./site";

export type ServicePageConfig = {
  label: string;
  title: string;
  description: string;
  overview: string;
  applications: string[];
  requirements: string[];
  benefits: string[];
  image: string;
  accent: string;
};

export function ServicePage({ config }: { config: ServicePageConfig }) {
  return (
    <PageShell
      eyebrow={config.label}
      title={config.title}
      intro={config.description}
      image={config.image}
    >
      <section className="service-detail-intro container">
        <div className="service-detail-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> SERVICE OVERVIEW
          </div>
          <h2>{config.accent}</h2>
          <p>{config.overview}</p>
          <a className="button button-yellow" href="/quote">
            Discuss this service <ArrowRight size={16} />
          </a>
        </div>
        <div className="service-detail-feature" style={{ backgroundImage: `url(${config.image})` }}>
          <span>{config.label}</span>
        </div>
      </section>
      <section className="service-detail-band">
        <div className="container service-detail-columns">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> WHERE IT FITS
            </div>
            <h2>Applications</h2>
            <div className="service-points">
              {config.applications.map((item) => (
                <span key={item}>
                  <Check size={15} /> {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> WHAT WE DISCUSS
            </div>
            <h2>Project inputs</h2>
            <div className="service-points">
              {config.requirements.map((item) => (
                <span key={item}>
                  <ClipboardCheck size={15} /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="service-benefits container">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> THE TAI APPROACH
          </div>
          <h2>A clear brief makes the next step easier.</h2>
          <p>
            {config.overview} Technical details can be approximate; our team will discuss the
            requirement before confirming a suitable arrangement.
          </p>
          <a className="text-link" href="/quote">
            Request a quote <ArrowRight size={16} />
          </a>
        </div>
        <div className="benefit-grid">
          {config.benefits.map((item, index) => (
            <div key={item}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="related-service">
        <div className="container">
          <div className="eyebrow light">
            <span className="eyebrow-line" /> READY WHEN YOU ARE
          </div>
          <h2>Plan your {config.label.toLowerCase()} requirement.</h2>
          <div className="related-actions">
            <a className="button button-yellow" href="/quote">
              Request a quote <ArrowRight size={16} />
            </a>
            <a className="button button-outline" href="/contact">
              Contact the team <MapPin size={16} />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

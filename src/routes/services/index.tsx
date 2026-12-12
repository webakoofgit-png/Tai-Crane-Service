import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, services } from "../../components/site";
export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () => ({ meta: [{ title: "Our Services | TAI Crane Services" }] }),
});
function ServicesPage() {
  return (
    <PageShell
      eyebrow="OUR SERVICES"
      title="Lifting solutions that move your business."
      intro="Crane-assisted loading, unloading, shifting and heavy material handling services planned around your site requirements."
      image="https://images.unsplash.com/photo-1784913104909-889905d83694?auto=format&fit=crop&w=1800&q=82"
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> WHAT WE DO
        </div>
        <h2>Explore our services</h2>
        <p>
          Choose the service that best describes your requirement, or contact our team if you are
          not sure where to start.
        </p>
      </section>
      <section className="container service-list-page">
        {services.map((s) => (
          <article className="service-list-card" key={s.slug}>
            <img src={s.image} alt={s.title} />
            <div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <a href={`/services/${s.slug}`}>
                Explore <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

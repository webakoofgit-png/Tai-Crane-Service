import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, productImages } from "../components/site";

const industries = [
  [
    "Logistics & Transportation",
    "Container handling, truck loading and movement support for logistics operations.",
    productImages[0],
  ],
  [
    "Manufacturing & Factories",
    "Industrial machinery loading, unloading and equipment shifting around factory sites.",
    productImages[3],
  ],
  [
    "Warehousing",
    "Planned lifting support for heavy goods, containers and material movement within warehouse operations.",
    productImages[6],
  ],
  [
    "Construction & Infrastructure",
    "Crane-assisted movement of heavy materials and equipment for suitable project locations.",
    productImages[1],
  ],
];

export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => ({ meta: [{ title: "Industries We Serve | TAI Crane Services" }] }),
});

function IndustriesPage() {
  return (
    <PageShell
      eyebrow="INDUSTRIES WE SERVE"
      title="Supporting the industries that keep things moving."
      intro="Our lifting conversations are shaped around the operational requirements of logistics, manufacturing, warehousing and project sites."
      image="https://images.unsplash.com/photo-1784913104909-889905d83694?auto=format&fit=crop&w=1800&q=82"
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> WHERE WE WORK
        </div>
        <h2>Industry-aware lifting support.</h2>
        <p>
          Every site has different access, timing and handling conditions. Explore the applications
          our crane services are designed to support.
        </p>
      </section>
      <section className="container industry-page-grid">
        {industries.map(([title, text, image], index) => (
          <article className="industry-page-card" key={title as string}>
            <div className="industry-page-image" style={{ backgroundImage: `url(${image})` }}>
              <span>0{index + 1}</span>
            </div>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="text-link" href="/quote">
                Discuss your requirement <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

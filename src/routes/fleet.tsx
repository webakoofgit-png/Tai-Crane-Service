import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, productImages } from "../components/site";

const fleet = [
  [
    "Mobile Hydraulic Crane",
    productImages[0],
    "Versatile lifting support for industrial sites, construction and logistics.",
  ],
  [
    "Truck Mounted Crane",
    productImages[6],
    "Road-ready lifting support for loading, unloading and project requirements.",
  ],
  [
    "Telescopic Crane",
    productImages[2],
    "Extended reach equipment discussed according to the site and lift requirement.",
  ],
  [
    "Hydra / Pick & Carry Crane",
    productImages[4],
    "Compact material handling support for suitable site applications.",
  ],
];

export const Route = createFileRoute("/fleet")({
  component: FleetPage,
  head: () => ({ meta: [{ title: "Our Fleet | TAI Crane Services" }] }),
});

function FleetPage() {
  return (
    <PageShell
      eyebrow="OUR FLEET"
      title="Equipment for the work in front of you."
      intro="Explore our crane categories and request availability. Final suitability and specifications are confirmed for every project."
      image="https://images.unsplash.com/photo-1784913104909-889905d83694?auto=format&fit=crop&w=1800&q=82"
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> EQUIPMENT CATALOGUE
        </div>
        <h2>Built for the lift.</h2>
        <p>
          We do not publish unverified capacities or models. Tell us about the load and site so our
          team can discuss suitable equipment.
        </p>
      </section>
      <section className="container equipment-grid">
        {fleet.map(([title, image, text]) => (
          <article className="equipment-card fleet-card" key={title as string}>
            <img src={image as string} alt={title as string} />
            <div>
              <span className="fleet-card-number">
                EQUIPMENT / 0{fleet.findIndex((item) => item[0] === title) + 1}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="text-link" href="/quote">
                Request availability <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

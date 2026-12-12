import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, productImages } from "../components/site";
const equipment = [
  { name: "Mobile Hydraulic Crane", image: productImages[0] },
  { name: "Truck Mounted Crane", image: productImages[6] },
  { name: "Hydra / Pick & Carry Crane", image: productImages[4] },
];
export const Route = createFileRoute("/equipment")({
  component: EquipmentPage,
  head: () => ({ meta: [{ title: "Our Equipment | TAI Crane Services" }] }),
});
function EquipmentPage() {
  return (
    <PageShell
      eyebrow="OUR EQUIPMENT"
      title="Equipment for the lift in front of you."
      intro="Explore equipment categories and request availability. Final suitability and specifications are confirmed for each project."
      image={equipment[0].image}
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> EQUIPMENT CATALOGUE
        </div>
        <h2>Our crane equipment</h2>
        <p>
          We do not publish unverified capacities or models. Share your requirement and our team
          will discuss the appropriate options.
        </p>
      </section>
      <section className="container equipment-grid">
        {equipment.map((item) => (
          <article className="equipment-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>Availability and verified specifications on request.</p>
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

import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/industrial-equipment-shifting")({
  component: ShiftingPage,
  head: () => ({ meta: [{ title: "Industrial Equipment Shifting | TAI Crane Services" }] }),
});
function ShiftingPage() {
  return (
    <ServicePage
      config={{
        label: "INDUSTRIAL SHIFTING",
        title: "Position equipment where work happens.",
        accent: "Industrial Equipment Shifting",
        description:
          "Crane-assisted movement and positioning of equipment at factories, warehouses and project locations.",
        overview:
          "We support businesses with crane-assisted movement and positioning of industrial equipment at factories, warehouses and other project locations. Every requirement is reviewed around the route, access and final placement.",
        applications: [
          "Factory movement",
          "Warehouse positioning",
          "Plant equipment relocation",
          "Project-site installation support",
        ],
        requirements: [
          "Origin and destination",
          "Route and access details",
          "Equipment profile",
          "Final placement needs",
        ],
        benefits: [
          "Movement planning",
          "Route-aware coordination",
          "Positioning-focused service",
          "Suitable equipment discussion",
        ],
        image: productImages[1],
      }}
    />
  );
}

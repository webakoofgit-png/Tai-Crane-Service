import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/machinery-loading-unloading")({
  component: MachineryPage,
  head: () => ({ meta: [{ title: "Machinery Loading & Unloading | TAI Crane Services" }] }),
});
function MachineryPage() {
  return (
    <ServicePage
      config={{
        label: "MACHINERY HANDLING",
        title: "Load heavy machinery with confidence.",
        accent: "Heavy Machinery Loading & Unloading",
        description:
          "Lifting assistance for industrial machinery and heavy equipment prepared for transportation or relocation.",
        overview:
          "Our machinery loading and unloading service supports businesses preparing industrial equipment for transportation, relocation and installation-related requirements. We discuss access, lifting points and movement sequence before the operation.",
        applications: [
          "Factory machinery",
          "Workshop equipment",
          "Industrial relocation",
          "Transportation preparation",
        ],
        requirements: [
          "Machine dimensions and weight",
          "Lifting points or drawings",
          "Loading vehicle details",
          "Site access and clearance",
        ],
        benefits: [
          "Pre-operation planning",
          "Heavy equipment handling",
          "Transportation coordination",
          "Clear scope before service",
        ],
        image: productImages[3],
      }}
    />
  );
}

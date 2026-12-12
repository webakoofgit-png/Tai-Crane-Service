import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/heavy-material-handling")({
  component: MaterialHandlingPage,
  head: () => ({ meta: [{ title: "Heavy Material Handling | TAI Crane Services" }] }),
});
function MaterialHandlingPage() {
  return (
    <ServicePage
      config={{
        label: "HEAVY MATERIAL HANDLING",
        title: "Handle the weight of the job.",
        accent: "Heavy Material Handling",
        description:
          "Crane-assisted movement of oversized goods, industrial components and heavy materials based on project requirements.",
        overview:
          "Our heavy material handling services support businesses requiring crane-assisted movement of oversized goods, industrial components and heavy materials based on project requirements.",
        applications: [
          "Oversized industrial goods",
          "Steel and engineering components",
          "Construction materials",
          "Warehouse and project handling",
        ],
        requirements: [
          "Material description",
          "Approximate weight and dimensions",
          "Site location",
          "Handling sequence",
        ],
        benefits: [
          "Project-specific discussion",
          "Oversized load support",
          "Site and access review",
          "No assumptions on suitability",
        ],
        image: productImages[4],
      }}
    />
  );
}

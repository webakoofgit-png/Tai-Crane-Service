import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/crane-rental")({
  component: CraneRentalPage,
  head: () => ({ meta: [{ title: "Crane Rental Services | TAI Crane Services" }] }),
});
function CraneRentalPage() {
  return (
    <ServicePage
      config={{
        label: "CRANE RENTAL",
        title: "Equipment for the lift ahead.",
        accent: "Professional Crane Rental Services",
        description:
          "Flexible crane rental support for project-based lifting, loading and heavy material handling requirements.",
        overview:
          "We offer crane rental support for project-based lifting, loading and industrial material handling requirements. Rental arrangements are discussed according to location, duration, load and lifting conditions.",
        applications: [
          "Project-based lifting",
          "Industrial loading",
          "Material handling",
          "Construction and infrastructure",
        ],
        requirements: [
          "Project location",
          "Expected rental duration",
          "Load description",
          "Site access information",
        ],
        benefits: [
          "Flexible project conversations",
          "Availability on request",
          "Suitability discussed first",
          "Support for planned operations",
        ],
        image: productImages[2],
      }}
    />
  );
}

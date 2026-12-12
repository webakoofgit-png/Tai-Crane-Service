import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/container-loading-unloading")({
  component: ContainerPage,
  head: () => ({ meta: [{ title: "Container Loading & Unloading | TAI Crane Services" }] }),
});
function ContainerPage() {
  return (
    <ServicePage
      config={{
        label: "CONTAINER HANDLING",
        title: "Move containers with control.",
        accent: "Container Loading & Unloading Services",
        description:
          "Crane-assisted container handling for logistics yards, warehouses and industrial locations.",
        overview:
          "Our container loading and unloading service assists businesses moving shipping containers onto trucks, trailers and designated industrial locations. The operation is discussed around container details, access, ground conditions and transportation requirements.",
        applications: [
          "Logistics yards",
          "Warehouses and factories",
          "Container transportation",
          "Industrial loading areas",
        ],
        requirements: [
          "Container dimensions and weight",
          "Vehicle or trailer details",
          "Access and ground conditions",
          "Preferred service date",
        ],
        benefits: [
          "Clear pre-lift coordination",
          "Site-aware handling discussion",
          "Support for loading and unloading",
          "Practical enquiry-led approach",
        ],
        image: productImages[0],
      }}
    />
  );
}

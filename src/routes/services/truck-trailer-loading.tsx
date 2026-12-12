import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "../../components/service-page";
import { productImages } from "../../components/site";
export const Route = createFileRoute("/services/truck-trailer-loading")({
  component: TruckLoadingPage,
  head: () => ({ meta: [{ title: "Truck & Trailer Loading | TAI Crane Services" }] }),
});
function TruckLoadingPage() {
  return (
    <ServicePage
      config={{
        label: "TRUCK & TRAILER LOADING",
        title: "Ready the load for the road.",
        accent: "Truck & Trailer Loading",
        description:
          "Lifting assistance for heavy goods, industrial materials and equipment being placed onto suitable transportation vehicles.",
        overview:
          "Our truck and trailer loading service provides lifting assistance for heavy goods, industrial materials and equipment being placed onto suitable transportation vehicles. The scope is planned around vehicle and site requirements.",
        applications: [
          "Flatbed trailer loading",
          "Industrial goods movement",
          "Heavy material dispatch",
          "Factory and warehouse loading",
        ],
        requirements: [
          "Vehicle type and deck height",
          "Load dimensions",
          "Loading location",
          "Securing and access details",
        ],
        benefits: [
          "Vehicle-aware planning",
          "Controlled loading discussions",
          "Heavy goods support",
          "Enquiry-to-schedule coordination",
        ],
        image: productImages[6],
      }}
    />
  );
}

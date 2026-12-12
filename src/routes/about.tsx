import { createFileRoute } from "@tanstack/react-router";
import { ContentSection, PageShell, productImages } from "../components/site";
export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: [{ title: "About Us | TAI Crane Services" }] }),
});
function AboutPage() {
  return (
    <PageShell
      eyebrow="ABOUT TAI"
      title="Crane services built around your requirements."
      intro="TAI Crane Services supports businesses with container handling, crane rental, machinery movement and heavy material loading requirements."
      image="https://images.unsplash.com/photo-1784913104909-889905d83694?auto=format&fit=crop&w=1800&q=82"
    >
      <ContentSection
        title="Professional lifting support."
        text="Our approach is centred on understanding each project, coordinating suitable equipment and delivering services according to the agreed requirements. We work with logistics, transportation, manufacturing, warehousing and industrial operations."
        image={productImages[0]}
      />
      <ContentSection
        reverse
        title="Precision. Reliability. Commitment."
        text="From the first enquiry to the planned operation, we keep the conversation clear and practical. Share your site, load and schedule with our team and we will discuss the next step."
        image={productImages[3]}
      />
    </PageShell>
  );
}

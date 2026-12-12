import { createFileRoute } from "@tanstack/react-router";
import { PageShell, productImages } from "../components/site";
const gallery = productImages;
export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({ meta: [{ title: "Gallery | TAI Crane Services" }] }),
});
function GalleryPage() {
  return (
    <PageShell
      eyebrow="GALLERY"
      title="A visual library of the lift."
      intro="Crane operations, equipment and material handling imagery for the work we support."
      image={gallery[1]}
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> PHOTO GALLERY
        </div>
        <h2>Crane operations</h2>
        <p>
          Client-owned and approved images can be added to these categories through the media
          library.
        </p>
      </section>
      <section className="container gallery-grid">
        {gallery.map((image, i) => (
          <div
            className="gallery-tile"
            key={image}
            style={{ backgroundImage: `url(${image})` }}
            aria-label={`Crane gallery image ${i + 1}`}
          />
        ))}
      </section>
    </PageShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageShell, productImages } from "../components/site";
const posts = [
  {
    title: "Understanding container loading and unloading",
    text: "A clear starting point for discussing site access, container details and handling requirements.",
    image: productImages[0],
  },
  {
    title: "Choosing crane services for industrial requirements",
    text: "What to share with a lifting team before discussing a service arrangement.",
    image: productImages[2],
  },
  {
    title: "Planning heavy machinery transportation",
    text: "A practical look at the information that helps a project conversation begin well.",
    image: productImages[6],
  },
];
export const Route = createFileRoute("/latest")({
  component: LatestPage,
  head: () => ({ meta: [{ title: "Latest Updates | TAI Crane Services" }] }),
});
function LatestPage() {
  return (
    <PageShell
      eyebrow="LATEST UPDATES"
      title="Useful ideas for the next lift."
      intro="Practical updates about crane services, container handling and industrial material movement."
      image={posts[0].image}
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> FROM TAI CRANE SERVICES
        </div>
        <h2>Latest updates</h2>
      </section>
      <section className="container latest-grid">
        {posts.map((post) => (
          <article className="latest-card" key={post.title}>
            <img src={post.image} alt="" />
            <div>
              <h3>{post.title}</h3>
              <p>{post.text}</p>
              <a className="text-link" href="/contact">
                Read more
              </a>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

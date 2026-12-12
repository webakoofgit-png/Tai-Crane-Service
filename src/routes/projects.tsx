import { createFileRoute } from "@tanstack/react-router";
import { PageShell, productImages } from "../components/site";
const projects = [
  {
    title: "Container loading application",
    category: "Illustrative service application",
    image: productImages[0],
  },
  {
    title: "Heavy machinery handling",
    category: "Illustrative service application",
    image: productImages[1],
  },
  {
    title: "Industrial equipment shifting",
    category: "Illustrative service application",
    image: productImages[3],
  },
  {
    title: "Truck loading operations",
    category: "Illustrative service application",
    image: productImages[6],
  },
];
export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({ meta: [{ title: "Projects | TAI Crane Services" }] }),
});
function ProjectsPage() {
  return (
    <PageShell
      eyebrow="OUR PROJECTS"
      title="Lifting, loading and material handling applications."
      intro="Explore the work our services are designed to support. Client-approved project profiles will be added when available."
      image={projects[0].image}
    >
      <section className="container page-intro">
        <div className="eyebrow">
          <span className="eyebrow-line" /> PROJECT APPLICATIONS
        </div>
        <h2>Our projects</h2>
        <p>
          These illustrative profiles explain the type of work supported by our services and are not
          presented as completed client projects.
        </p>
      </section>
      <section className="container project-page-grid">
        {projects.map((project) => (
          <article
            className="project-tile"
            key={project.title}
            style={{ backgroundImage: `url(${project.image})` }}
          >
            <div>
              <small>{project.category}</small>
              <h3>{project.title}</h3>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

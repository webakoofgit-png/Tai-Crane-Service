import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "../components/site";
export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({ meta: [{ title: "Contact Us | TAI Crane Services" }] }),
});
function ContactPage() {
  return (
    <PageShell
      eyebrow="CONTACT US"
      title="Let’s discuss your lifting requirement."
      intro="Share a little about the project and our team will help you discuss suitable crane services and quotation details."
      image="https://images.unsplash.com/photo-1784913104909-889905d83694?auto=format&fit=crop&w=1800&q=82"
    >
      <section className="container contact-cards">
        <div className="contact-card">
          <Phone />
          <h3>Call our team</h3>
          <p>+91 98765 43210</p>
        </div>
        <div className="contact-card">
          <Mail />
          <h3>Email us</h3>
          <p>hello@taicraneservices.com</p>
        </div>
        <div className="contact-card">
          <MapPin />
          <h3>Service locations</h3>
          <p>India · Project locations by appointment</p>
        </div>
      </section>
      <section className="container content-section">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> GET IN TOUCH
          </div>
          <h2>Tell us what needs moving.</h2>
          <p>
            For a detailed enquiry, use our request a quote form with the load description, location
            and preferred date.
          </p>
          <a className="button button-yellow" href="/quote">
            Request a quote
          </a>
        </div>
        <div
          className="content-image"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1200&q=82)",
          }}
        />
      </section>
    </PageShell>
  );
}

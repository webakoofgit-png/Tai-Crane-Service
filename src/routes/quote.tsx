import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/site";
export const Route = createFileRoute("/quote")({
  component: QuotePage,
  head: () => ({ meta: [{ title: "Request a Quote | TAI Crane Services" }] }),
});
function QuotePage() {
  return (
    <PageShell
      eyebrow="REQUEST A QUOTE"
      title="Let’s plan the next lift."
      intro="Tell us about your project. Technical details can be approximate or marked as not sure."
      image="https://images.unsplash.com/photo-1645302122742-a368994c2a49?auto=format&fit=crop&w=1800&q=82"
    >
      <section className="quote-page">
        <div className="container">
          <div className="quote-form">
            <h2>Project enquiry</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <label>
                  First name
                  <input required />
                </label>
                <label>
                  Last name
                  <input required />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Email address
                  <input required type="email" />
                </label>
                <label>
                  Phone number
                  <input required type="tel" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Company name
                  <input />
                </label>
                <label>
                  Select service
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Container Loading & Unloading</option>
                    <option>Crane Rental Services</option>
                    <option>Heavy Machinery Loading & Unloading</option>
                    <option>Industrial Equipment Shifting</option>
                    <option>Truck & Trailer Loading</option>
                    <option>Heavy Material Handling</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
              <label>
                Project location
                <input />
              </label>
              <label>
                Message
                <textarea rows={5} placeholder="Tell us about the load, site and preferred date." />
              </label>
              <label>
                <input type="checkbox" required /> I agree to the privacy policy and terms.
              </label>
              <button className="button button-yellow" type="submit">
                Send enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

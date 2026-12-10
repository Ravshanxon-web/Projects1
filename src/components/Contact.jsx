
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <p className="eyebrow">06 / HAVE SOMETHING IN MIND?</p>

        <h2>
          Let’s Build Something
          <br />
          Great Together
        </h2>

        <div className="contact-grid">

          <div className="contact-info">
            <p className="contact-intro">
              Have an interesting project or opportunity? Let's talk.
            </p>

            <div>
              <small>TELEGRAM</small>
              <a href="#contact">@ravshanxon ↗</a>
            </div>

            <div>
              <small>EMAIL / PLACEHOLDER</small>
              <a href="#contact">hello@your-email.com</a>
            </div>

            <div>
              <small>ELSEWHERE</small>
              <p>
                <a href="#contact">GitHub ↗</a>
                <a href="#contact">LinkedIn ↗</a>
              </p>
            </div>

            <a className="personal-site" href="#home">
              ravshanxon.uz ↗
            </a>
          </div>

          <form className="contact-form">
            <div className="contact-fields">
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>

              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
            </div>

            <label>
              Message
              <textarea placeholder="Tell me a little about your project..." />
            </label>

            <button type="button">Send Message ↗</button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;

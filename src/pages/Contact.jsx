
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:rihan@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">LET'S CONNECT</p>
        <h1>Let's Work <span>Together.</span></h1>
        <p>Have a project or business idea? Let's discuss it.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Let's talk about your next project.</h2>

          <p>
            I am open to digital marketing opportunities,
            freelance projects and creative collaborations.
          </p>

          <div className="contact-detail">
            <span>☎</span>
            <div>
              <small>Phone / WhatsApp</small>
              <h3>8287555397</h3>
            </div>
          </div>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <small>Email</small>
              <h3>rihan@example.com</h3>
            </div>
          </div>

          <a
            className="primary-btn"
            href="https://wa.me/918287555397"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label>Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <label>Your Message</label>
          <textarea
            placeholder="Tell me about your project..."
            rows="5"
            required
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button type="submit" className="primary-btn">
            Send Message ↗
          </button>
        </form>
      </div>
    </section>
  );
}

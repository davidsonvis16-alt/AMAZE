import React, { useState } from "react";
import { BUSINESS } from "../data/constants.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi Amaze Furnitures, I'm ${form.name}. ${form.message}`);
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section__eyebrow">Get in touch</div>
        <h2 className="section__title">Visit the showroom, or message us directly</h2>
        <p className="section__lead" style={{ marginBottom: 40 }}>
          We reply fastest on WhatsApp. For custom orders, send a photo or sketch of what you have in mind.
        </p>

        <div className="contact-grid">
          <div>
            <div className="contact-card">
              <h3>Showroom</h3>
              <p>{BUSINESS.location}</p>
            </div>
            <div className="contact-card">
              <h3>Reach us</h3>
              <p>WhatsApp / Call: <a href={`https://wa.me/${BUSINESS.whatsapp}`}>{BUSINESS.phone}</a></p>
              <p>Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              <p>Instagram: <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">@amaze__furnitures</a></p>
            </div>
            <div className="contact-card">
              <h3>Opening hours</h3>
              {BUSINESS.hours.map((h) => (
                <p key={h.day}>{h.day}: {h.time}</p>
              ))}
            </div>
          </div>

          <div className="contact-card" style={{ padding: 0, overflow: "hidden" }}>
            <iframe
              className="map-embed"
              title="Amaze Furnitures location"
              src="https://www.google.com/maps?q=Zetech+University,+Ruiru,+Kenya&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="contact-card" style={{ marginTop: 40, maxWidth: 520 }}>
          <h3>Quick message</h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{ padding: "12px 14px", border: "1px solid var(--border-light)", borderRadius: 3, fontSize: "0.9rem" }}
            />
            <textarea
              required
              placeholder="What are you looking for?"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ padding: "12px 14px", border: "1px solid var(--border-light)", borderRadius: 3, fontSize: "0.9rem", resize: "vertical" }}
            />
            <button type="submit" className="btn-primary" style={{ background: "var(--color-charcoal)", color: "#fff" }}>
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

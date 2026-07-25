import React from "react";
import { Link } from "react-router-dom";
import { BUSINESS, IMAGES, PRODUCTS } from "../data/constants.js";
import ProductRow from "../components/ProductRow.jsx";

export default function Home() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      >
        <div className="hero__content">
          <div className="hero__eyebrow">Amaze Furnitures — Ruiru, Kenya</div>
          <h1 className="hero__title">{BUSINESS.tagline}</h1>
          <p className="hero__sub">{BUSINESS.subTagline} Sofas, beds, and dining sets built for real Kenyan homes — with free local delivery and pay-on-delivery.</p>
          <div className="hero__ctas">
            <Link to="/products" className="btn-primary">Shop Collections</Link>
            <Link to="/contact" className="btn-ghost">Visit Showroom</Link>
          </div>
        </div>
        <div className="hero__scroll"><span /> Scroll</div>
      </section>

      <section className="section">
        <div className="container about-strip">
          <div>
            <div className="section__eyebrow">Our Craft</div>
            <h2 className="section__title">Comfort is a standard, not an upgrade.</h2>
            <p className="section__lead">
              Every Amaze piece is built to hold up to real family life — sturdy frames, dense foam,
              and fabric that wears well. We design in Ruiru and deliver countrywide, with free local
              delivery and honest pricing in Kenyan shillings.
            </p>
          </div>
          <img src={IMAGES.aboutStrip} alt="Amaze Furnitures workshop detail" loading="lazy" />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section__eyebrow">Featured</div>
          <h2 className="section__title">Bestselling pieces this month</h2>
          <p className="section__lead" style={{ marginBottom: 10 }}>
            Swipe through our most-loved sofas, beds, and dining sets.
          </p>
          <ProductRow products={featured} />
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section__eyebrow" style={{ margin: "0 auto 14px" }}>Custom Orders</div>
          <h2 className="section__title">Want it in your own fabric or size?</h2>
          <p className="section__lead" style={{ margin: "0 auto 30px" }}>
            We customise colour, material, and dimensions for most pieces. Send us a photo on
            WhatsApp and we'll quote you the same day.
          </p>
          <a
            className="btn-primary"
            style={{ background: "var(--color-charcoal)", color: "#fff", display: "inline-block" }}
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank" rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

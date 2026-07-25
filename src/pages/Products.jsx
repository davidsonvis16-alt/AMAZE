import React, { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/constants.js";
import ProductRow from "../components/ProductRow.jsx";

export default function Products() {
  const [active, setActive] = useState("All");
  const cats = ["All", ...CATEGORIES];

  const grouped = active === "All"
    ? CATEGORIES.map((cat) => ({ cat, items: PRODUCTS.filter((p) => p.category === cat) }))
    : [{ cat: active, items: PRODUCTS.filter((p) => p.category === active) }];

  return (
    <section className="section">
      <div className="container">
        <div className="section__eyebrow">Collections</div>
        <h2 className="section__title">Shop by category</h2>
        <p className="section__lead" style={{ marginBottom: 32 }}>
          All prices in KES. Free local delivery around Ruiru, countrywide delivery available.
        </p>

        <div className="filter-bar">
          {cats.map((c) => (
            <button
              key={c}
              className={active === c ? "active" : ""}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {grouped.map(({ cat, items }) =>
          items.length ? (
            <div key={cat} style={{ marginBottom: 30 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: 4 }}>{cat}</h3>
              <ProductRow products={items} />
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}

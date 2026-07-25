import React, { useRef } from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductRow({ products }) {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div className="scroll-row">
      <div className="scroll-row__track" ref={trackRef}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="scroll-row__nav">
        <button onClick={() => scrollBy(-1)} aria-label="Scroll left">←</button>
        <button onClick={() => scrollBy(1)} aria-label="Scroll right">→</button>
      </div>
    </div>
  );
}

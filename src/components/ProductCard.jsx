import React from "react";
import { formatKES } from "../data/constants.js";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card__inner">
        <div className="product-card__img-wrap">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
        <div className="product-card__body">
          <div className="product-card__tag">{product.category}</div>
          <div className="product-card__name">{product.name}</div>
          <div className="product-card__price">{formatKES(product.price)}</div>
          <span className="product-card__cta">View details →</span>
        </div>
      </div>
    </div>
  );
}

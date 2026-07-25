import React from "react";
import { BUSINESS } from "../data/constants.js";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20Amaze%20Furnitures%2C%20I%27d%20like%20to%20ask%20about...`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      ●
    </a>
  );
}

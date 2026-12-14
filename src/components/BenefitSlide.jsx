import React from "react";

import Icon from "./Icons";

// owner-supplied health-need photos (same ones as the Product Category page)
const photoFiles = import.meta.glob("../assets/categories/*.jpg", { eager: true, import: "default" });
const photos = Object.fromEntries(
  Object.entries(photoFiles).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url])
);

export default function BenefitSlide({ product, data }) {
  return (
    <div className="bslide" role="img" aria-label={`${product.name} – key benefits: ${data.points.map((p) => p.text).join(", ")}`}>
      <div className="bslide-photo" style={{ backgroundImage: photos[data.need] ? `url(${photos[data.need]})` : undefined }} />
      <div className="bslide-shade" />

      <div className="bslide-top">
        <span className="bslide-chip"><Icon name={data.need} size={15} /> Key benefits</span>
        <h3>{data.title}</h3>
      </div>

      <div className="bslide-panel">
        {product.image && <img className="bslide-pack" src={product.image} alt="" />}
        <p className="bslide-name">{product.name}</p>
        <ul>
          {data.points.map((p) => (
            <li key={p.text}>
              <span className="bslide-ico"><Icon name={p.icon} size={18} /></span>
              {p.text}
            </li>
          ))}
        </ul>
        <p className="bslide-note">Traditional Ayurvedic use · use as directed by a physician</p>
      </div>
    </div>
  );
}

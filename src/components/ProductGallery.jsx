import React, { useEffect, useRef, useState } from "react";

import BenefitSlide from "./BenefitSlide";
import Icon from "./Icons";
import ProductImage from "./ProductImage";
import { benefits } from "../data/benefits";

// Product photo + "key benefits" slide, with arrows, thumbnails and swipe.
export default function ProductGallery({ product }) {
  const data = benefits[product.id];
  const slides = [
    { key: "photo", label: "Product photo", node: <ProductImage product={product} eager /> },
    ...(data ? [{ key: "benefits", label: "Key benefits", node: <BenefitSlide product={product} data={data} /> }] : []),
  ];
  const [i, setI] = useState(0);
  const touch = useRef(null);

  useEffect(() => setI(0), [product.id]);

  if (slides.length === 1) return <div className="pgal"><div className="pgal-slide">{slides[0].node}</div></div>;

  const go = (n) => setI((n + slides.length) % slides.length);

  return (
    <div className="pgal">
      <div
        className="pgal-stage"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        <div className="pgal-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s, n) => (
            <div className="pgal-slide" key={s.key} aria-hidden={n !== i}>{s.node}</div>
          ))}
        </div>
        <button type="button" className="pgal-arrow pgal-arrow--prev" onClick={() => go(i - 1)} aria-label="Previous image">
          <Icon name="chevron" size={18} />
        </button>
        <button type="button" className="pgal-arrow pgal-arrow--next" onClick={() => go(i + 1)} aria-label="Next image">
          <Icon name="chevron" size={18} />
        </button>
      </div>

      <div className="pgal-thumbs" role="tablist" aria-label="Product images">
        {slides.map((s, n) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={n === i}
            className={`pgal-thumb ${n === i ? "is-active" : ""}`}
            onClick={() => setI(n)}
          >
            {s.key === "photo" ? <ProductImage product={product} /> : (
              <span className="pgal-thumb-ben"><Icon name={data.need} size={22} /><small>Benefits</small></span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

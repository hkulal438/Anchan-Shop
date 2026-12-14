import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Icon from "../components/Icons";
import "../stores.css";
import { STORE_LIST_PDF, mapsEmbed, mapsLink, storeCities, storeCount } from "../data/stores";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Stores that stock Anchan products — address, phone, map and the official list as proof
export default function Stores() {
  const { hash } = useLocation();
  const [q, setQ] = useState("");
  const [city, setCity] = useState(() => {
    const h = decodeURIComponent(hash.slice(1));
    return storeCities.find((c) => slug(c.city) === h)?.city || "";
  });
  const [active, setActive] = useState(null); // { store, city }

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return storeCities
      .filter((c) => !city || c.city === city)
      .map((c) => ({
        ...c,
        stores: c.stores.filter(
          (s) => !term || `${s.name} ${s.address} ${c.city} ${s.phones.join(" ")}`.toLowerCase().includes(term)
        ),
      }))
      .filter((c) => c.stores.length);
  }, [q, city]);

  const mapQuery = active
    ? `${active.store.name}, ${active.store.address}, ${active.city}`
    : city
      ? `${city}, Karnataka`
      : "Anchan Clinic, Dhanvantari Road, Padubidri, Karnataka 574111";

  return (
    <div className="stores">
      <section className="cats-band">
        <div className="container">
          <nav className="crumbs crumbs--center" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron" size={14} />
            <span>Store Locator</span>
          </nav>
          <h1>Our Products Are Available In These Stores</h1>
          <p>
            Buy Anchan Ayurvedic medicines in person at {storeCount} trusted stores, pharmacies and clinics
            across {storeCities.length} towns and cities.
          </p>
        </div>
      </section>

      <div className="container st-page">
        <div className="st-layout">
          <div>
            <div className="st-tools">
              <label className="st-search">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by store name, area or pincode"
                  aria-label="Search stores"
                />
              </label>
              <div className="st-chips" role="tablist" aria-label="Choose a town">
                <button type="button" className={`st-chip ${!city ? "is-active" : ""}`} onClick={() => { setCity(""); setActive(null); }}>
                  All towns
                </button>
                {storeCities.map((c) => (
                  <button
                    key={c.city}
                    type="button"
                    className={`st-chip ${city === c.city ? "is-active" : ""}`}
                    onClick={() => { setCity(c.city); setActive(null); }}
                  >
                    {c.city} ({c.stores.length})
                  </button>
                ))}
              </div>
            </div>

            {groups.length === 0 && <p className="st-empty">No store matches “{q}”. Try another name or town.</p>}

            {groups.map((c) => (
              <section key={c.city} className="st-group" id={slug(c.city)}>
                <h2>{c.city} <small>{c.stores.length} {c.stores.length === 1 ? "store" : "stores"}</small></h2>
                <div className="st-grid">
                  {c.stores.map((s) => {
                    const isActive = active?.store === s;
                    return (
                      <article key={s.name + s.address} className={`st-card ${isActive ? "is-active" : ""}`}>
                        <h3>{s.name}</h3>
                        <p className="st-addr"><Icon name="pin" size={16} />{s.address}</p>
                        {s.phones.length > 0 && (
                          <div className="st-phones">
                            {s.phones.map((p) => (
                              <a key={p} href={`tel:${p.replace(/^0/, "+91")}`}><Icon name="phone" size={14} /> {p}</a>
                            ))}
                          </div>
                        )}
                        <div className="st-card-actions">
                          <button type="button" className="st-link" onClick={() => { setActive({ store: s, city: c.city }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                            <Icon name="pin" size={14} /> Show on map
                          </button>
                          <a className="st-link" href={mapsLink(s, c.city)} target="_blank" rel="noreferrer">
                            Directions <Icon name="arrow" size={14} />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <aside className="st-side">
            <div className="st-map">
              <iframe
                key={mapQuery}
                title={`Map: ${mapQuery}`}
                src={mapsEmbed(mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="st-map-cap">
                <strong>{active ? active.store.name : city || "Anchan Ayurvedic Industries, Padubidri"}</strong>
                {active ? active.store.address : "Tap “Show on map” on any store to see it here."}
              </div>
            </div>

            <div className="st-proof">
              <h3>Official stockist list</h3>
              This list comes from Anchan Ayurvedic Industries' own record of authorised stockists and
              partner clinics. View or download the original document as proof.
              <div>
                <a className="btn btn-primary" href={STORE_LIST_PDF} target="_blank" rel="noreferrer">
                  View stockist list (PDF) <Icon name="arrow" size={16} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  BookOpen,
  Cable,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Fan,
  Menu,
  Maximize2,
  Package,
  Search,
  ShoppingBasket,
  Star,
  Sparkles,
  Tv,
  X,
} from "lucide-react";

import ProductCatalog from "@/components/ProductCatalog";

type Department = {
  name: string;
  detail: string;
  icon: typeof ShoppingBasket;
  key: string;
  catalogId: string;
};

const departments: Department[] = [
  { name: "Groceries", detail: "Everyday pantry and household essentials", icon: ShoppingBasket, key: "groceries essentials pantry", catalogId: "groceries-catalog" },
  { name: "Premium cosmetics", detail: "A separate range of premium beauty", icon: Sparkles, key: "premium cosmetics beauty", catalogId: "premium-cosmetics-catalog" },
  { name: "Gadgets", detail: "Useful technology, accessories and grooming", icon: Cable, key: "gadgets tech accessories clippers grooming", catalogId: "gadgets-catalog" },
  { name: "Home appliances", detail: "Appliances, televisions and freezers", icon: Fan, key: "home appliances household televisions tv freezers cooling", catalogId: "home-appliances-catalog" },
  { name: "Solar: DC & AC", detail: "Solar products for DC and AC needs", icon: BatteryCharging, key: "solar dc ac power", catalogId: "solar-dc-ac-catalog" },
  { name: "Stationery", detail: "Supplies for school, work and everyday use", icon: BookOpen, key: "stationery school office", catalogId: "stationery-catalog" },
];

const quickLinks = departments.map((department) => department.name);
const storePhotos = [
  { file: "20261216164246_IMG_5067.webp", alt: "Intelligible Investments storefront and entrance in Bulawayo", caption: "Welcome to our store", kind: "" },
  { file: "20261216164105_IMG_5059.webp", alt: "Wide view of stocked shelves inside the shop", caption: "A little bit of everything", kind: "" },
  { file: "20261216164038_IMG_5057.webp", alt: "Steam iron in front of shelves stocked with home and personal-care goods", caption: "Useful things for home", kind: "store-photo--portrait" },
  { file: "20261216164050_IMG_5058.webp", alt: "Bags and homewares displayed on shelves inside the shop", caption: "Homewares and more", kind: "" },
  { file: "20261216164142_IMG_5062.webp", alt: "Row of cooking stoves and appliances inside the store", caption: "Appliances for everyday living", kind: "" },
  { file: "20261216164224_IMG_5066.webp", alt: "Groceries and pantry essentials displayed in the shop", caption: "Everyday essentials", kind: "" },
  { file: "20261216164204_IMG_5064.webp", alt: "Solar batteries, inverters and power products on display", caption: "Power for your home", kind: "" },
  { file: "20261216164326_IMG_5071.webp", alt: "Wall display of chargers, cables, locks and electronics accessories", caption: "Gadgets and useful accessories", kind: "" },
  { file: "20261216164537_IMG_5079.webp", alt: "Grocery shelves stocked with cereals, rice, pantry goods and drinks", caption: "Pantry favourites", kind: "" },
  { file: "20261216164525_IMG_5078.webp", alt: "Team member presenting an inverter beside solar batteries", caption: "Friendly product guidance", kind: "store-photo--portrait" },
  { file: "20261216164904_IMG_5094.webp", alt: "Smiling team member behind the shop counter presenting a product", caption: "Here to help you choose", kind: "" },
];
const storePhotoUrl = (file: string, width: number) => `${import.meta.env.BASE_URL}images/store/${file.replace(/\.webp$/, `-${width}.webp`)}`;
const orbitPositions = [[50, 7], [80, 25], [80, 75], [50, 93], [20, 75], [20, 25]] as const;

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const filteredDepartments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return departments;
    return departments.filter((department) => `${department.name} ${department.detail} ${department.key}`.toLowerCase().includes(normalized));
  }, [query]);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (lightboxIndex === null) {
      lightboxTriggerRef.current?.focus();
      return;
    }
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") { event.preventDefault(); setLightboxIndex((index) => index === null ? null : (index + storePhotos.length - 1) % storePhotos.length); }
      if (event.key === "ArrowRight") { event.preventDefault(); setLightboxIndex((index) => index === null ? null : (index + 1) % storePhotos.length); }
      if (event.key === "Tab") {
        const controls = Array.from(document.querySelectorAll<HTMLButtonElement>(".gallery-lightbox-panel button:not(:disabled)"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex]);

  return (
    <div className="storefront">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announcement">
        <span className="announcement-mark" aria-hidden="true" />
        <span className="announcement-copy" aria-hidden="true"><span className="announcement-track"><span>A little bit of everything, all in one place</span><span>A little bit of everything, all in one place</span></span></span>
        <span className="sr-only">A little bit of everything, all in one place</span>
        <span className="announcement-location"><span>Bulawayo, Zimbabwe</span></span>
      </div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Intelligible Investments home" onClick={closeMenu}>
          <img src={`${import.meta.env.BASE_URL}brand/intelligible-investments-logo.webp`} alt="" aria-hidden="true" width="320" height="213" />
        </a>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#departments" onClick={closeMenu}>Shop departments <ChevronDown size={14} aria-hidden="true" /></a>
          <a href="#store-gallery" onClick={closeMenu}>Our store</a>
          <a href="#visit" onClick={closeMenu}>Visit & contact</a>
          <a className="header-cta" href="#departments" onClick={closeMenu}>Explore the store <ArrowRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title" style={{ "--hero-image": `url("${import.meta.env.BASE_URL}images/hero/intelligible-investments-storefront.webp")` } as CSSProperties}>
          <div className="hero-copy">
            <p className="eyebrow"><span /> Your neighbourhood, your everything shop</p>
            <h1 id="hero-title">Good things<br />for <em>every day.</em></h1>
            <p className="hero-lede">From the kitchen cupboard to the living room, from everyday beauty to brighter power — find more of what you need under one roof.</p>
            <div className="hero-actions">
              <a className="button button-brand" href="#departments">Browse departments <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="text-link" href="#about">A little about us <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <div className="hero-note"><span className="note-icon"><ShoppingBasket size={17} /></span><span>Shopping for home, school and everything in between.</span></div>
          </div>
          <div className="hero-art" aria-label="Intelligible Investments, a multi-category store in Bulawayo">
            <div className="hero-art-glow" />
            <div className="gold-orbit orbit-one" />
            <div className="gold-orbit orbit-two" />
            <div className="hero-emblem" aria-hidden="true"><img className="hero-brand-symbol" src={`${import.meta.env.BASE_URL}brand/intelligible-investments-symbol.webp`} alt="" width="640" height="377" /></div>
            <nav className="department-orbit" aria-label="Explore our six departments">
              {departments.map((department, index) => {
                const [left, top] = orbitPositions[index];
                return <a className="orbit-department" key={department.name} href={`#${department.catalogId}`} style={{ left: `${left}%`, top: `${top}%` }}><span>{department.name}</span></a>;
              })}
            </nav>
            <div className="hero-art-caption"><span>INTELLIGIBLE</span><span>INVESTMENTS</span></div>
          </div>
        </section>

        <section className="review-invite" aria-labelledby="review-title">
          <div className="review-copy"><p className="eyebrow eyebrow-dark">Your voice matters</p><h2 id="review-title">Have you shopped with us?</h2><p>Share an honest review on Google Maps to help neighbours discover our store.</p><div className="review-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={28} fill="currentColor" />)}</div></div>
          <a className="button button-dark" href="https://www.google.com/maps/search/?api=1&query=Intelligible%20Investments%20Bulawayo%20Zimbabwe" target="_blank" rel="noreferrer">Find us on Google Maps <ArrowRight size={16} aria-hidden="true" /></a>
        </section>

        <section className="quick-shop" aria-label="Shop popular departments">
          <span className="quick-label">Find your aisle</span>
          <div className="quick-links">{quickLinks.map((label) => <a key={label} href="#departments" onClick={() => setQuery(label)}>{label}<ArrowRight size={13} aria-hidden="true" /></a>)}</div>
        </section>

        <section className="departments-section section-wrap" id="departments" aria-labelledby="departments-title">
          <div className="section-heading">
            <div><p className="eyebrow eyebrow-dark">A store with range</p><h2 id="departments-title">A little bit of <em>everything.</em></h2><p className="section-intro">Start with what you came for — and discover what else is waiting.</p></div>
            <label className="search-box"><Search size={18} aria-hidden="true" /><span className="sr-only">Search departments</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search departments" /><kbd>/</kbd></label>
          </div>
          <div className="department-grid" aria-live="polite">
            {filteredDepartments.map((department, index) => {
              const Icon = department.icon;
              const catalogId = department.catalogId;
              return <article className={`department-card card-${index % 4} department-card--has-catalog`} key={department.name}>
                <span className="department-icon"><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></span>
                <span className="department-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="department-copy"><strong>{department.name}</strong><small>{department.detail}</small></span>
                {catalogId && <a className="department-view-link" href={`#${catalogId}`}>View sample items <ArrowRight size={13} aria-hidden="true" /></a>}
              </article>;
            })}
            {filteredDepartments.length === 0 && <div className="empty-search"><CircleHelp size={22} /><p>No departments match “{query}”. Try beauty, solar or groceries.</p><button type="button" onClick={() => setQuery("")}>Clear search</button></div>}
          </div>
          <p className="catalogue-note"><Package size={16} aria-hidden="true" /> The sample listings below are illustrative. Real products, photos, prices and availability are still to be confirmed.</p>
        </section>

        <section className="store-gallery section-wrap" id="store-gallery" aria-labelledby="store-gallery-title">
          <div className="store-gallery-heading">
            <div className="store-gallery-title-block"><p className="eyebrow eyebrow-dark">Come on in <span className="gallery-live-dot" aria-hidden="true" /></p><h2 id="store-gallery-title">A look inside <em>our shop.</em></h2><p className="section-intro">Real moments from our Bulawayo store — explore the shelves, discover the range and meet the people ready to help.</p><div className="gallery-meta"><span>11 STORE PHOTOS</span><i aria-hidden="true" /><span>BULAWAYO, ZIMBABWE</span></div></div>
            <span className="store-gallery-mark" aria-hidden="true">II <small>INTELLIGIBLE<br />INVESTMENTS</small></span>
          </div>
          <div className="store-gallery-grid">
            {storePhotos.map((photo, index) => <figure className={`store-photo store-photo--${index + 1} ${photo.kind}`} key={photo.file} style={{ "--photo-index": index } as CSSProperties}>
              <button className="store-photo-trigger" type="button" aria-label={`View larger: ${photo.caption}`} aria-haspopup="dialog" onClick={(event) => { lightboxTriggerRef.current = event.currentTarget; setLightboxIndex(index); }}>
                <img src={storePhotoUrl(photo.file, 480)} srcSet={`${storePhotoUrl(photo.file, 480)} 480w, ${storePhotoUrl(photo.file, 960)} 960w, ${storePhotoUrl(photo.file, 1600)} 1600w`} sizes="(max-width: 680px) 48vw, (max-width: 1224px) 31vw, 380px" alt={photo.alt} loading="lazy" decoding="async" />
                <span className="gallery-zoom-hint"><Maximize2 size={15} aria-hidden="true" /> View photo</span>
              </button>
              <figcaption><span>{photo.caption}</span><span className="store-photo-number">{String(index + 1).padStart(2, "0")}</span></figcaption>
            </figure>)}
          </div>
          <p className="store-gallery-note">A few scenes from our shop. Product selection and availability may change.</p>
        </section>

        {lightboxIndex !== null && (() => {
          const photo = storePhotos[lightboxIndex];
          const stepPhoto = (step: number) => setLightboxIndex((index) => index === null ? null : (index + step + storePhotos.length) % storePhotos.length);
          return <div className="gallery-lightbox">
            <button className="gallery-lightbox-backdrop" type="button" aria-label="Close photo viewer" onClick={() => setLightboxIndex(null)} />
            <section className="gallery-lightbox-panel" role="dialog" aria-modal="true" aria-label={`Shop photo ${lightboxIndex + 1} of ${storePhotos.length}`} onClick={(event) => event.stopPropagation()}>
              <button className="gallery-lightbox-close" type="button" aria-label="Close photo viewer" autoFocus onClick={() => setLightboxIndex(null)}><X size={22} /></button>
              <button className="gallery-lightbox-arrow gallery-lightbox-prev" type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}><ChevronLeft size={28} /></button>
              <figure className="gallery-lightbox-figure"><img src={storePhotoUrl(photo.file, 1600)} alt={photo.alt} /><figcaption>{photo.caption}</figcaption></figure>
              <button className="gallery-lightbox-arrow gallery-lightbox-next" type="button" aria-label="Next photo" onClick={() => stepPhoto(1)}><ChevronRight size={28} /></button>
              <p className="gallery-lightbox-count">{String(lightboxIndex + 1).padStart(2, "0")} / {String(storePhotos.length).padStart(2, "0")}</p>
            </section>
          </div>;
        })()}

        <ProductCatalog />

        <section className="story-section" id="about" aria-labelledby="story-title">
          <div className="story-rule" aria-hidden="true"><span /></div>
          <div className="story-content"><p className="eyebrow"><span /> Rooted in Bulawayo</p><h2 id="story-title">One stop for<br /><em>more of life.</em></h2><p>Intelligible Investments brings a broad mix of everyday goods and home essentials together — from groceries and stationery to beauty, gadgets, appliances and solar power.</p><p>We’re building a simpler way to find the things you need, right here in Bulawayo.</p><a className="button button-outline" href="#visit">Find out how to shop <ArrowRight size={16} aria-hidden="true" /></a></div>
          <div className="story-seal" aria-hidden="true"><span>I</span><small>GOOD THINGS<br />EVERY DAY</small><i /></div>
        </section>

        <section className="visit-section section-wrap" id="visit" aria-labelledby="visit-title">
          <div className="visit-card"><div className="visit-icon"><Tv size={27} strokeWidth={1.4} /></div><div><p className="eyebrow eyebrow-dark">Your local store</p><h2 id="visit-title">Let’s find what<br />you’re looking for.</h2><p>We’re based in Bulawayo, Zimbabwe. Store address, directions and ordering details are being added soon.</p></div><a className="button button-dark" href="#departments">Explore departments <ArrowRight size={16} aria-hidden="true" /></a><span className="visit-decoration" aria-hidden="true">II</span></div>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#top">INTELLIGIBLE <span>INVESTMENTS</span></a><p>Everyday essentials and more, in Bulawayo.</p><a href="#top">Back to top ↑</a><small>© {new Date().getFullYear()} Intelligible Investments. Product and store details will be confirmed by the shop.</small></footer>
    </div>
  );
}

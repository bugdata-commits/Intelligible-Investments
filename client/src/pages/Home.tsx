import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  BookOpen,
  Cable,
  ChevronDown,
  CircleHelp,
  Fan,
  Flower2,
  Menu,
  Package,
  Search,
  Scissors,
  ShoppingBasket,
  Snowflake,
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
  { name: "Affordable cosmetics", detail: "Everyday beauty and cosmetics", icon: Flower2, key: "affordable cosmetics beauty", catalogId: "affordable-cosmetics-catalog" },
  { name: "Premium cosmetics", detail: "A separate range of premium beauty", icon: Sparkles, key: "premium cosmetics beauty", catalogId: "premium-cosmetics-catalog" },
  { name: "Gadgets", detail: "Gadgets and useful technology", icon: Cable, key: "gadgets tech accessories", catalogId: "gadgets-catalog" },
  { name: "Affordable gadgets", detail: "Accessible tech and everyday devices", icon: Cable, key: "affordable gadgets budget devices", catalogId: "affordable-gadgets-catalog" },
  { name: "Home appliances", detail: "Standard appliances for the home", icon: Fan, key: "home appliances household", catalogId: "home-appliances-catalog" },
  { name: "Televisions", detail: "Televisions for your home", icon: Tv, key: "televisions television tv screens", catalogId: "televisions-catalog" },
  { name: "Freezers", detail: "Freezers and home cooling", icon: Snowflake, key: "freezers freezer cooling", catalogId: "freezers-catalog" },
  { name: "Solar: DC & AC", detail: "Solar products for DC and AC needs", icon: BatteryCharging, key: "solar dc ac power", catalogId: "solar-dc-ac-catalog" },
  { name: "Clippers & grooming", detail: "Clippers, scissors and grooming tools", icon: Scissors, key: "clippers scissors grooming tools", catalogId: "clippers-grooming-catalog" },
  { name: "Stationery", detail: "Supplies for school, work and everyday use", icon: BookOpen, key: "stationery school office", catalogId: "stationery-catalog" },
];

const quickLinks = ["Groceries", "Affordable cosmetics", "Premium cosmetics", "Gadgets", "Televisions", "Freezers", "Solar: DC & AC", "Stationery"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filteredDepartments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return departments;
    return departments.filter((department) => `${department.name} ${department.detail} ${department.key}`.toLowerCase().includes(normalized));
  }, [query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="storefront">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announcement"><span className="announcement-mark" aria-hidden="true" /> A little bit of everything, all in one place <span className="announcement-location">Bulawayo, Zimbabwe</span></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Intelligible Investments home" onClick={closeMenu}>
          <img src={`${import.meta.env.BASE_URL}brand/intelligible-investments-logo.png`} alt="Intelligible Investments" width="112" height="76" />
          <span className="brand-name">INTELLIGIBLE <small>INVESTMENTS</small></span>
        </a>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#departments" onClick={closeMenu}>Shop departments <ChevronDown size={14} aria-hidden="true" /></a>
          <a href="#about" onClick={closeMenu}>Our store</a>
          <a href="#visit" onClick={closeMenu}>Visit & contact</a>
          <a className="header-cta" href="#departments" onClick={closeMenu}>Explore the store <ArrowRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Your neighbourhood, your everything shop</p>
            <h1 id="hero-title">Good things<br />for <em>every day.</em></h1>
            <p className="hero-lede">From the kitchen cupboard to the living room, from everyday beauty to brighter power — find more of what you need under one roof.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#departments">Browse departments <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="text-link" href="#about">A little about us <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <div className="hero-note"><span className="note-icon"><ShoppingBasket size={17} /></span><span>Shopping for home, school and everything in between.</span></div>
          </div>
          <div className="hero-art" aria-label="Intelligible Investments, a multi-category store in Bulawayo">
            <div className="hero-art-glow" />
            <div className="gold-orbit orbit-one" />
            <div className="gold-orbit orbit-two" />
            <div className="hero-emblem"><span className="emblem-i">I</span><span className="emblem-bars"><i /><i /><i /></span></div>
            <div className="hero-art-caption"><span>INTELLIGIBLE</span><span>INVESTMENTS</span></div>
            <div className="floating-tag tag-one"><ShoppingBasket size={15} /> Everyday finds</div>
            <div className="floating-tag tag-two"><BatteryCharging size={15} /> Home & power</div>
          </div>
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
                {catalogId && <a className="department-view-link" href={`#${catalogId}`}>View 10 sample items <ArrowRight size={13} aria-hidden="true" /></a>}
              </article>;
            })}
            {filteredDepartments.length === 0 && <div className="empty-search"><CircleHelp size={22} /><p>No departments match “{query}”. Try beauty, solar or groceries.</p><button type="button" onClick={() => setQuery("")}>Clear search</button></div>}
          </div>
          <p className="catalogue-note"><Package size={16} aria-hidden="true" /> The sample listings below are illustrative. Real products, photos, prices and availability are still to be confirmed.</p>
        </section>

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

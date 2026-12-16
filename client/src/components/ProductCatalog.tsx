import { useEffect, useState } from "react";
import {
  Apple,
  ArrowRight,
  Backpack,
  BatteryCharging,
  Bean,
  Bluetooth,
  BookOpen,
  Brush,
  Calculator,
  Cable,
  Camera,
  Coffee,
  CookingPot,
  Cookie,
  Droplet,
  Droplets,
  Eye,
  Fan,
  Flashlight,
  Flower2,
  Folder,
  Gamepad2,
  Gem,
  Headphones,
  Heart,
  Highlighter,
  Lightbulb,
  Milk,
  Microwave,
  MonitorPlay,
  Notebook,
  Package,
  Palette,
  PenLine,
  Plug,
  PlugZap,
  Power,
  Refrigerator,
  Ruler,
  Scissors,
  ShieldCheck,
  Smartphone,
  Snowflake,
  ShoppingBasket,
  Speaker,
  Sparkles,
  SprayCan,
  Sun,
  Tv,
  Usb,
  Watch,
  WashingMachine,
  Wheat,
  Wind,
  Zap,
  X,
  type LucideIcon,
} from "lucide-react";

type Tone = "mustard" | "sage" | "sky" | "rose" | "lilac";

type SampleProduct = {
  name: string;
  detail: string;
  icon: LucideIcon;
  tone: Tone;
  artLabel: string;
};

type ProductDepartment = {
  id: string;
  name: string;
  intro: string;
  products: SampleProduct[];
};

const tones: Tone[] = ["mustard", "sage", "sky", "rose", "lilac"];

function sampleItems(names: string[], icons: LucideIcon[], label: string, toneOffset = 0): SampleProduct[] {
  return names.map((name, index) => ({
    name,
    detail: "Photo and final details to follow",
    icon: icons[index % icons.length],
    tone: tones[(index + toneOffset) % tones.length],
    artLabel: `${label} ${String(index + 1).padStart(2, "0")}`,
  }));
}

const catalogs: ProductDepartment[] = [
  {
    id: "groceries-catalog",
    name: "Groceries",
    intro: "Familiar pantry ideas to start the sample shelf.",
    products: sampleItems(
      ["Maize meal", "Rice", "Cooking oil", "Granulated sugar", "Dried beans", "Tea", "Powdered milk", "Breakfast cereal", "Biscuits", "Fresh apples"],
      [Wheat, Package, Droplets, Package, Bean, Coffee, Milk, Wheat, Cookie, Apple],
      "PANTRY",
    ),
  },
  {
    id: "premium-cosmetics-catalog",
    name: "Premium cosmetics",
    intro: "A separate sample range for elevated beauty routines.",
    products: sampleItems(
      ["Face serum", "Daily moisturiser", "Facial cleanser", "Sun-care lotion", "Foundation", "Mascara", "Lipstick", "Makeup brush set", "Fragrance", "Skincare gift set"],
      [Droplet, Flower2, Sparkles, Sun, Palette, Eye, Palette, Brush, SprayCan, Gem],
      "BEAUTY",
      2,
    ),
  },
  {
    id: "gadgets-catalog",
    name: "Gadgets",
    intro: "Useful technology, accessories and grooming essentials to browse.",
    products: [
      ...sampleItems(
        ["Wireless earbuds", "Power bank", "Bluetooth speaker", "Smart watch", "Phone charger", "Charging cable", "Memory card", "Phone stand", "Portable game controller", "Wireless headphones"],
        [Headphones, BatteryCharging, Speaker, Watch, PlugZap, Cable, Usb, Smartphone, Gamepad2, Bluetooth],
        "TECH",
        3,
      ),
      ...sampleItems(
        ["Hair clippers", "Precision trimmer", "Barber scissors", "Hair brush", "Barber comb", "Electric shaver", "Clipper blade set", "Barber cape", "Grooming kit", "Nose and ear trimmer"],
        [Scissors, Zap, Scissors, Brush, Scissors, Zap, Scissors, Package, Sparkles, Zap],
        "GROOMING",
        4,
      ),
    ],
  },
  {
    id: "home-appliances-catalog",
    name: "Home appliances",
    intro: "Home appliances, televisions and freezers for everyday living.",
    products: [
      ...sampleItems(
        ["Electric kettle", "Blender", "Toaster", "Microwave oven", "Steam iron", "Washing machine", "Pedestal fan", "Vacuum cleaner", "Refrigerator", "Rice cooker"],
        [Coffee, Wind, Package, Microwave, Wind, WashingMachine, Fan, Wind, Refrigerator, CookingPot],
        "HOME",
      ),
      ...sampleItems(
        ["LED television", "Smart television", "Android TV", "Compact television", "Large-screen TV", "4K television", "Living-room TV", "Bedroom TV", "TV wall mount", "TV remote control"],
        [Tv, MonitorPlay, Tv, Tv, MonitorPlay, Tv, Tv, Tv, MonitorPlay, Package],
        "TV & VIEWING",
        1,
      ),
      ...sampleItems(
        ["Chest freezer", "Upright freezer", "Compact freezer", "Deep freezer", "Display freezer", "Home freezer", "Shop freezer", "Freezer basket", "Freezer organiser", "Cooling appliance"],
        [Snowflake, Refrigerator, Snowflake, Refrigerator, Snowflake, Refrigerator, Snowflake, Package, Package, Wind],
        "COOLING",
        2,
      ),
    ],
  },
  {
    id: "solar-dc-ac-catalog",
    name: "Solar: DC & AC",
    intro: "DC and AC solar-product examples for home power.",
    products: sampleItems(
      ["Solar panel", "Solar inverter", "Battery backup", "Charge controller", "DC light bulb", "Solar lantern", "DC fan", "AC power inverter", "Solar cable", "Solar home kit"],
      [Sun, Zap, BatteryCharging, Power, Lightbulb, Flashlight, Fan, PlugZap, Cable, BatteryCharging],
      "SOLAR POWER",
      3,
    ),
  },
  {
    id: "stationery-catalog",
    name: "Stationery",
    intro: "Useful picks for school, study and the office.",
    products: sampleItems(
      ["Exercise books", "Ruled notebooks", "Ballpoint pens", "Graphite pencils", "Highlighter pens", "Rulers and geometry sets", "Pocket calculators", "School scissors", "File folders", "School backpacks"],
      [BookOpen, Notebook, PenLine, PenLine, Highlighter, Ruler, Calculator, Scissors, Folder, Backpack],
      "STUDY",
    ),
  },
];

function ProductCard({ product, department }: { product: SampleProduct; department: string }) {
  const Icon = product.icon;

  return (
    <article className="product-card">
      <div className={`product-art tone-${product.tone}`} aria-hidden="true">
        <span className="product-art-mark">MOCK-UP</span>
        <span className="product-art-object"><Icon size={42} strokeWidth={1.45} /></span>
        <span className="product-art-label">{product.artLabel}</span>
      </div>
      <div className="product-info">
        <p className="product-kind">{department} / sample item</p>
        <h4>{product.name}</h4>
        <p className="product-detail">{product.detail}</p>
        <button className="add-to-cart" type="button" onClick={() => window.dispatchEvent(new CustomEvent("store:add-to-cart", { detail: { name: product.name, department } }))}>Add to cart <ShoppingBasket size={14} aria-hidden="true" /></button>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [cart, setCart] = useState<{ name: string; department: string; quantity: number }[]>(() => {
    try { return typeof window === "undefined" ? [] : JSON.parse(window.localStorage.getItem("intelligible-investments-cart") ?? "[]"); }
    catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutChoiceOpen, setCheckoutChoiceOpen] = useState(false);

  useEffect(() => {
    const addItem = (event: Event) => {
      const { name, department } = (event as CustomEvent<{ name: string; department: string }>).detail;
      setCart((items) => {
        const existing = items.find((item) => item.name === name && item.department === department);
        return existing ? items.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { name, department, quantity: 1 }];
      });
      setCartOpen(true);
    };
    window.addEventListener("store:add-to-cart", addItem);
    return () => window.removeEventListener("store:add-to-cart", addItem);
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem("intelligible-investments-cart", JSON.stringify(cart)); } catch { /* Cart remains available for this visit. */ }
  }, [cart]);

  const updateQuantity = (name: string, department: string, delta: number) => {
    setCart((items) => items.map((item) => item.name === name && item.department === department ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  };
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const message = ["Hello Intelligible Investments! I'd like to check availability for:", ...cart.map((item) => `• ${item.name} (${item.department}) × ${item.quantity}`), "Please confirm availability and current prices. Thank you!"].join("\n");
  const checkoutUrl = `https://wa.me/263714833472?text=${encodeURIComponent(message)}`;
  const browserCheckoutUrl = `https://api.whatsapp.com/send?phone=263714833472&text=${encodeURIComponent(message)}`;
  const isAndroid = typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
  const androidAppLink = (packageName: string) => `intent://send?phone=263714833472&text=${encodeURIComponent(message)}#Intent;scheme=whatsapp;package=${packageName};S.browser_fallback_url=${encodeURIComponent(browserCheckoutUrl)};end`;

  return (
    <section className="catalogue-section section-wrap" id="sample-products" aria-labelledby="sample-products-title">
      <div className="catalogue-intro">
        <div>
          <p className="eyebrow eyebrow-dark">A first look at the shelves</p>
          <h2 id="sample-products-title">A few good <em>everyday finds.</em></h2>
          <p className="section-intro">Six departments bring together groceries, beauty, technology, home appliances, solar power and stationery. Product photos and final details can be added when the store supplies them.</p>
        </div>
        <aside className="catalogue-disclaimer" aria-label="Sample products notice">
          These names and illustrations are placeholders only. Final products, photos, prices and availability will be confirmed by the store.
        </aside>
      </div>

      {cart.length > 0 && <aside className={`cart-widget${cartOpen ? " cart-widget-open" : ""}`} aria-label="Shopping cart">
        {cartOpen && <div className="cart-details">
          <div className="cart-heading"><strong>Your enquiry cart</strong><button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X size={18} /></button></div>
          <p className="cart-note">Sample items only — the store will confirm availability and prices on WhatsApp.</p>
          <ul>{cart.map((item) => <li key={`${item.department}-${item.name}`}><span><strong>{item.name}</strong><small>{item.department}</small></span><div className="quantity-control"><button type="button" aria-label={`Remove one ${item.name}`} onClick={() => updateQuantity(item.name, item.department, -1)}>−</button><span>{item.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={() => updateQuantity(item.name, item.department, 1)}>+</button></div></li>)}</ul>
          {isAndroid ? <button className="cart-checkout" type="button" onClick={() => setCheckoutChoiceOpen((open) => !open)}>Check out <ArrowRight size={16} /></button> : <a className="cart-checkout" href={checkoutUrl}>Check out <ArrowRight size={16} /></a>}
          {checkoutChoiceOpen && isAndroid && <div className="checkout-app-choices" role="group" aria-label="Choose WhatsApp app">
            <p>Choose which WhatsApp app to use:</p>
            <a href={androidAppLink("com.whatsapp")}>Open WhatsApp Messenger</a>
            <a href={androidAppLink("com.whatsapp.w4b")}>Open WhatsApp Business</a>
            <a href={browserCheckoutUrl}>Continue in browser</a>
          </div>}
          <button className="cart-continue" type="button" onClick={() => { setCartOpen(false); setCheckoutChoiceOpen(false); }}>Continue shopping</button>
          <button className="cart-clear" type="button" onClick={() => setCart([])}>Clear cart</button>
        </div>}
        <button className="cart-toggle" type="button" aria-expanded={cartOpen} onClick={() => setCartOpen((open) => !open)}><ShoppingBasket size={18} /> Cart <span>{itemCount}</span></button>
      </aside>}

      <div className="catalogue-groups">
        {catalogs.map((department) => (
          <section className="product-department" id={department.id} key={department.id} aria-labelledby={`${department.id}-title`}>
            <div className="product-department-heading">
              <div>
                <p className="product-count">{department.products.length} sample items</p>
                <h3 id={`${department.id}-title`}>{department.name}</h3>
                <p>{department.intro}</p>
              </div>
              <a href="#departments">Browse all departments</a>
            </div>
            <div className="product-grid">
              {department.products.map((product) => <ProductCard key={product.name} product={product} department={department.name} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

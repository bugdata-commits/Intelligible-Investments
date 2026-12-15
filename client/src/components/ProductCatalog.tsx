import {
  Apple,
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
    id: "affordable-cosmetics-catalog",
    name: "Affordable cosmetics",
    intro: "Everyday beauty and personal-care sample picks.",
    products: sampleItems(
      ["Body lotion", "Petroleum jelly", "Lip balm", "Bar soap", "Shampoo", "Conditioner", "Deodorant", "Face cleanser", "Lip gloss", "Nail polish"],
      [Droplet, Flower2, Heart, Sparkles, SprayCan, Droplets, Flower2, Droplet, Palette, Sparkles],
      "DAILY CARE",
      1,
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
    intro: "Useful technology and accessories to browse.",
    products: sampleItems(
      ["Wireless earbuds", "Power bank", "Bluetooth speaker", "Smart watch", "Phone charger", "Charging cable", "Memory card", "Phone stand", "Portable game controller", "Wireless headphones"],
      [Headphones, BatteryCharging, Speaker, Watch, PlugZap, Cable, Usb, Smartphone, Gamepad2, Bluetooth],
      "TECH",
      3,
    ),
  },
  {
    id: "affordable-gadgets-catalog",
    name: "Affordable gadgets",
    intro: "Accessible tech-accessory sample ideas.",
    products: sampleItems(
      ["Wired earphones", "USB charging cable", "Wall charger", "Phone case", "Screen protector", "Phone holder", "USB flash drive", "Mini speaker", "LED reading light", "Portable fan"],
      [Headphones, Cable, Plug, Smartphone, ShieldCheck, Smartphone, Usb, Speaker, Lightbulb, Fan],
      "EVERYDAY TECH",
      4,
    ),
  },
  {
    id: "home-appliances-catalog",
    name: "Home appliances",
    intro: "Household appliance examples for the home.",
    products: sampleItems(
      ["Electric kettle", "Blender", "Toaster", "Microwave oven", "Steam iron", "Washing machine", "Pedestal fan", "Vacuum cleaner", "Refrigerator", "Rice cooker"],
      [Coffee, Wind, Package, Microwave, Wind, WashingMachine, Fan, Wind, Refrigerator, CookingPot],
      "HOME",
    ),
  },
  {
    id: "televisions-catalog",
    name: "Televisions",
    intro: "Television styles shown as sample listings.",
    products: sampleItems(
      ["LED television", "Smart television", "Android TV", "Compact television", "Large-screen TV", "4K television", "Living-room TV", "Bedroom TV", "TV wall mount", "TV remote control"],
      [Tv, MonitorPlay, Tv, Tv, MonitorPlay, Tv, Tv, Tv, MonitorPlay, Package],
      "TV & VIEWING",
      1,
    ),
  },
  {
    id: "freezers-catalog",
    name: "Freezers",
    intro: "Freezer types and cold-storage examples.",
    products: sampleItems(
      ["Chest freezer", "Upright freezer", "Compact freezer", "Deep freezer", "Display freezer", "Home freezer", "Shop freezer", "Freezer basket", "Freezer organiser", "Cooling appliance"],
      [Snowflake, Refrigerator, Snowflake, Refrigerator, Snowflake, Refrigerator, Snowflake, Package, Package, Wind],
      "COOLING",
      2,
    ),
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
    id: "clippers-grooming-catalog",
    name: "Clippers & grooming",
    intro: "Barbering and personal-grooming sample essentials.",
    products: sampleItems(
      ["Hair clippers", "Precision trimmer", "Barber scissors", "Hair brush", "Barber comb", "Electric shaver", "Clipper blade set", "Barber cape", "Grooming kit", "Nose and ear trimmer"],
      [Scissors, Zap, Scissors, Brush, Scissors, Zap, Scissors, Package, Sparkles, Zap],
      "GROOMING",
      4,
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
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  return (
    <section className="catalogue-section section-wrap" id="sample-products" aria-labelledby="sample-products-title">
      <div className="catalogue-intro">
        <div>
          <p className="eyebrow eyebrow-dark">A first look at the shelves</p>
          <h2 id="sample-products-title">A few good <em>everyday finds.</em></h2>
          <p className="section-intro">All eleven departments now have ten sample items each. Product photos and final details can be added when the store supplies them.</p>
        </div>
        <aside className="catalogue-disclaimer" aria-label="Sample products notice">
          These names and illustrations are placeholders only. Final products, photos, prices and availability will be confirmed by the store.
        </aside>
      </div>

      <div className="catalogue-groups">
        {catalogs.map((department) => (
          <section className="product-department" id={department.id} key={department.id} aria-labelledby={`${department.id}-title`}>
            <div className="product-department-heading">
              <div>
                <p className="product-count">10 sample items</p>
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

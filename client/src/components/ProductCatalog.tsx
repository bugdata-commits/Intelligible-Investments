import {
  Apple,
  Backpack,
  Bean,
  BookOpen,
  Calculator,
  Coffee,
  Cookie,
  Droplets,
  Folder,
  Highlighter,
  Milk,
  Notebook,
  Package,
  PenLine,
  Ruler,
  Scissors,
  Wheat,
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

const catalogs: ProductDepartment[] = [
  {
    id: "stationery-catalog",
    name: "Stationery",
    intro: "Useful picks for school, study and the office.",
    products: [
      { name: "Exercise books", detail: "An everyday classroom essential", icon: BookOpen, tone: "mustard", artLabel: "STUDY" },
      { name: "Ruled notebooks", detail: "For notes, lists and plans", icon: Notebook, tone: "sage", artLabel: "NOTES" },
      { name: "Ballpoint pens", detail: "A desk and school-bag staple", icon: PenLine, tone: "sky", artLabel: "WRITE" },
      { name: "Graphite pencils", detail: "For writing, sketching and working things out", icon: PenLine, tone: "rose", artLabel: "SKETCH" },
      { name: "Highlighter pens", detail: "A bright addition to study supplies", icon: Highlighter, tone: "lilac", artLabel: "MARK" },
      { name: "Rulers and geometry sets", detail: "Handy tools for class and projects", icon: Ruler, tone: "mustard", artLabel: "MEASURE" },
      { name: "Pocket calculators", detail: "A useful companion for schoolwork", icon: Calculator, tone: "sage", artLabel: "CALCULATE" },
      { name: "School scissors", detail: "A practical craft and classroom tool", icon: Scissors, tone: "sky", artLabel: "CREATE" },
      { name: "File folders", detail: "Keep papers together and organised", icon: Folder, tone: "rose", artLabel: "ORGANISE" },
      { name: "School backpacks", detail: "Room for books and everyday essentials", icon: Backpack, tone: "lilac", artLabel: "ON THE GO" },
    ],
  },
  {
    id: "groceries-catalog",
    name: "Groceries",
    intro: "Familiar pantry items to start the sample shelf.",
    products: [
      { name: "Maize meal", detail: "A familiar pantry staple", icon: Wheat, tone: "mustard", artLabel: "PANTRY" },
      { name: "Rice", detail: "A versatile cupboard essential", icon: Package, tone: "sage", artLabel: "KITCHEN" },
      { name: "Cooking oil", detail: "A kitchen cupboard basic", icon: Droplets, tone: "sky", artLabel: "COOK" },
      { name: "Granulated sugar", detail: "For tea, baking and everyday use", icon: Package, tone: "rose", artLabel: "BAKING" },
      { name: "Dried beans", detail: "A hearty pantry ingredient", icon: Bean, tone: "lilac", artLabel: "PANTRY" },
      { name: "Tea", detail: "A familiar everyday brew", icon: Coffee, tone: "mustard", artLabel: "TEA TIME" },
      { name: "Powdered milk", detail: "A handy kitchen cupboard item", icon: Milk, tone: "sage", artLabel: "KITCHEN" },
      { name: "Breakfast cereal", detail: "A simple start to the day", icon: Wheat, tone: "sky", artLabel: "MORNING" },
      { name: "Biscuits", detail: "A treat for the tea break", icon: Cookie, tone: "rose", artLabel: "TEA TIME" },
      { name: "Fresh apples", detail: "A colourful fruit-basket idea", icon: Apple, tone: "lilac", artLabel: "FRESH" },
    ],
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
          <p className="section-intro">Two starter departments, with ten sample items in each to show how the online store can grow.</p>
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

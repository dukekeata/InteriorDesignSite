import { Metadata } from "next";
import Image from "next/image";
import { formatLabel, productCards } from "../../../lib/site-data";

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const label = formatLabel(category);
  return {
    title: `Shop ${label} | Interiors by McCoy`,
    description: `Discover top-quality ${label} products to complete your interior design space.`,
  };
}

export default async function ProductCategoryPage({ params }: Props) {
  const { category } = await params;
  const product = productCards.find(p => p.slug === category);
  const image = product?.image || `https://picsum.photos/seed/products-${encodeURIComponent(category)}/960/420`;

  return (
    <section className="page-card" style={{ padding: "0", overflow: "hidden" }}>
      <div className="media-thumb-wrapper" style={{ aspectRatio: "21 / 9" }}>
        <Image
          className="media-thumb"
          src={image}
          alt={`${formatLabel(category)} category`}
          fill
          priority={true}
          style={{ objectPosition: "center 30%" }}
        />
        <div style={{
          position: "absolute",
          inset: "0",
          background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "40px"
        }}>
          <h1 className="page-title" style={{ color: "white", margin: "0", fontSize: "3rem" }}>{formatLabel(category)}</h1>
        </div>
      </div>
      
      <div style={{ padding: "40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h2 className="section-title" style={{ margin: "0" }}>Featured Collection</h2>
            <p className="media-subtitle">Curated {formatLabel(category)} pieces for your home.</p>
          </div>
          <button className="auth-button" style={{ width: "auto" }}>Filter & Sort</button>
        </div>

        <div className="link-grid">
          {/* Mock Product Grid */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="media-link">
              <div className="media-thumb-wrapper">
                <Image
                  src={`https://picsum.photos/seed/item-${category}-${i}/400/500`}
                  alt="Product"
                  fill
                  className="media-thumb"
                />
              </div>
              <div className="media-content">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <h3 className="media-title">Premium {formatLabel(category)} Piece</h3>
                  <span style={{ fontWeight: "600", color: "var(--primary)" }}>${(Math.random() * 500 + 100).toFixed(2)}</span>
                </div>
                <p className="media-subtitle">Handcrafted with sustainable materials.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

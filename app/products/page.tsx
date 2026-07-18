import { MediaCard } from "../../components/MediaCard";
import { productCards } from "../../lib/site-data";

export default function ProductsPage() {
  return (
    <section className="page-card">
      <h1 className="page-title">Products</h1>
      <ul className="link-grid">
        {productCards.map((card) => (
          <li key={card.slug}>
            <MediaCard
              href={`/products/${card.slug}`}
              image={card.image}
              title={card.slug}
              subtitle={card.description}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

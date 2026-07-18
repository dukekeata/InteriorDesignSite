import Link from "next/link";
import { formatLabel, storyCards } from "../../lib/site-data";

export default function MagazinePage() {
  return (
    <section className="page-card">
      <h1 className="page-title">Stories</h1>
      <div className="link-grid">
        {storyCards.map((card) => (
          <Link key={card.slug} className="media-link" href={`/magazine/${card.slug}`}>
            <img className="media-thumb" src={card.image} alt={`${formatLabel(card.slug)} story`} loading="lazy" />
            <span className="media-content">
              <span className="media-title">{formatLabel(card.slug)}</span>
              <span className="media-subtitle">{card.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { formatLabel, professionalCards } from "../../lib/site-data";

export default function ProfessionalsPage() {
  return (
    <section className="page-card">
      <h1 className="page-title">Professionals</h1>
      <div className="link-grid">
        {professionalCards.map((card) => (
          <Link key={card.slug} className="media-link" href={`/professionals/${card.slug}`}>
            <img className="media-thumb" src={card.image} alt={`${formatLabel(card.slug)} profile`} loading="lazy" />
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

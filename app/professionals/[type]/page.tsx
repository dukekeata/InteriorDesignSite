import { formatLabel } from "../../../lib/site-data";

export default async function ProfessionalTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;

  return (
    <section className="page-card">
      <h1 className="page-title">Professional Category</h1>
      <img
        className="media-thumb"
        src={`https://picsum.photos/seed/professionals-${encodeURIComponent(type)}/960/420`}
        alt={`${formatLabel(type)} professional category`}
      />
      <p>
        Current type: <strong>{formatLabel(type)}</strong>
      </p>
    </section>
  );
}

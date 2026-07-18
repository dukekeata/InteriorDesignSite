import { formatLabel } from "../../../../lib/site-data";

export default async function PhotoDetailPage({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const { section, slug } = await params;

  return (
    <section className="page-card">
      <h1 className="page-title">Photo Idea</h1>
      <p>
        Section: <strong>{formatLabel(section)}</strong>
      </p>
      <p>
        Idea: <strong>{formatLabel(slug)}</strong>
      </p>
    </section>
  );
}

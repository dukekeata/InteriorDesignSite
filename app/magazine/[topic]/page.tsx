import { formatLabel } from "../../../lib/site-data";

export default async function MagazineTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;

  return (
    <section className="page-card">
      <h1 className="page-title">Story Topic</h1>
      <img
        className="media-thumb"
        src={`https://picsum.photos/seed/stories-${encodeURIComponent(topic)}/960/420`}
        alt={`${formatLabel(topic)} story topic`}
      />
      <p>
        Current topic: <strong>{formatLabel(topic)}</strong>
      </p>
    </section>
  );
}

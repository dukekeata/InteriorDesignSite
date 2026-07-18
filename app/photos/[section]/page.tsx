import { Metadata } from "next";
import { MediaCard } from "../../../components/MediaCard";
import { formatLabel, getIdeaImage, photoSections } from "../../../lib/site-data";

type Props = {
  params: Promise<{ section: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const label = formatLabel(section);
  return {
    title: `${label} Design Ideas | Interiors by McCoy`,
    description: `Browse the best ${label} design ideas and inspiration to transform your home.`,
  };
}

export default async function PhotoSectionPage({ params }: Props) {
  const { section } = await params;
  const ideas = photoSections[section] ?? [];

  return (
    <section className="page-card">
      <h1 className="page-title">{formatLabel(section)}</h1>
      <ul className="link-grid">
        {ideas.map((slug) => (
          <li key={slug}>
            <MediaCard
              href={`/photos/${section}/${slug}`}
              image={getIdeaImage(section, slug)}
              title={slug}
              subtitle="Explore curated inspiration for this design idea."
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

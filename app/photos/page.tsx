import { MediaCard } from "../../components/MediaCard";

const localPhotos = [
  {
    slug: "living-room",
    image: "/photos/living_room.png",
    title: "Living Room Inspiration",
    subtitle: "Cozy seating and layered textures to refresh your lounge.",
  },
  {
    slug: "kitchen",
    image: "/photos/kitchen.png",
    title: "Kitchen Design",
    subtitle: "Clean, functional layouts for modern cooking spaces.",
  },
  {
    slug: "bedroom",
    image: "/photos/bedroom.png",
    title: "Bedroom Retreat",
    subtitle: "Soft lighting and calming tones for restful nights.",
  },
  {
    slug: "bathroom",
    image: "/photos/bathroom.png",
    title: "Bathroom Spa",
    subtitle: "Spa-inspired finishes for a luxurious daily routine.",
  },
  {
    slug: "outdoor-lounge",
    image: "/photos/outdoor-lounge.jpeg",
    title: "Outdoor Lounge",
    subtitle: "Relaxed alfresco styling for patios and terraces.",
  },
  {
    slug: "home-office",
    image: "/photos/home-office.jpeg",
    title: "Home Office",
    subtitle: "A stylish and productive home office with natural light.",
  },
  {
    slug: "bohemian",
    image: "/photos/bohemian.jpeg",
    title: "Bohemian Living",
    subtitle: "A vibrant, eclectic bohemian styled living space.",
  },
];

export default function PhotosPage() {
  return (
    <section className="page-card">
      <h1 className="page-title">Ideas</h1>
      <h2 className="section-title">Your Interior Design Photos</h2>
      <ul className="link-grid">
        {localPhotos.map(({ slug, image, title, subtitle }) => (
          <li key={slug}>
            <MediaCard
              href={`/photos/${slug}`}
              image={image}
              title={title}
              subtitle={subtitle}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

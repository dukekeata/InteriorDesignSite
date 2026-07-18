import Link from "next/link";
import { MediaCard } from "../components/MediaCard";
import { formatLabel, photoSectionCards, productCards, professionalCards, storyCards } from "../lib/site-data";

const featuredCards = [
  {
    href: `/photos/${photoSectionCards[0]?.slug ?? "room-ideas"}`,
    title: "Ideas",
    subtitle: photoSectionCards[0]?.description ?? "Explore room inspiration.",
    image: photoSectionCards[0]?.image ?? "https://picsum.photos/seed/home-ideas/640/420",
  },
  {
    href: `/products/${productCards[0]?.slug ?? "furniture"}`,
    title: "Products",
    subtitle: productCards[0]?.description ?? "Browse curated products.",
    image: productCards[0]?.image ?? "https://picsum.photos/seed/home-products/640/420",
  },
  {
    href: `/professionals/${professionalCards[0]?.slug ?? "interior-designers"}`,
    title: "Professionals",
    subtitle: professionalCards[0]?.description ?? "Connect with design experts.",
    image: professionalCards[0]?.image ?? "https://picsum.photos/seed/home-pros/640/420",
  },
  {
    href: `/magazine/${storyCards[0]?.slug ?? "decorating-guides"}`,
    title: "Stories",
    subtitle: storyCards[0]?.description ?? "Learn from practical guides.",
    image: storyCards[0]?.image ?? "https://picsum.photos/seed/home-stories/640/420",
  },
];

const directoryLinks = [
  { href: "/photos", label: "Photo Ideas Directory" },
  { href: "/products", label: "Products Directory" },
  { href: "/professionals", label: "Professionals Directory" },
  { href: "/magazine", label: "Stories Directory" },
  { href: "/discussions", label: "Community Discussions" },
  { href: "/ideabooks", label: "Saved Ideabooks" },
];

const homeStats = [
  { value: `${photoSectionCards.length}+`, label: "Idea Collections" },
  { value: `${productCards.length}+`, label: "Product Categories" },
  { value: `${professionalCards.length}+`, label: "Professional Types" },
  { value: `${storyCards.length}+`, label: "Editorial Topics" },
];

const workflowSteps = [
  {
    title: "1. Discover",
    text: "Start with curated room and style inspiration to define your direction.",
    href: "/photos",
    action: "Browse Ideas",
  },
  {
    title: "2. Plan",
    text: "Compare products, save references, and create a practical execution list.",
    href: "/products",
    action: "View Products",
  },
  {
    title: "3. Execute",
    text: "Hire specialists and follow proven advice to deliver your project smoothly.",
    href: "/professionals",
    action: "Hire Pros",
  },
];

export default function HomePage() {
  return (
    <div className="home-stack">
      <section className="page-card home-hero">
        <p className="home-kicker">Interiors by McCoy</p>
        <h1 className="page-title">Design Better Spaces with a Clear Plan</h1>
        <p className="home-intro">
          Discover room ideas, source products, connect with trusted professionals, and learn from practical stories—all in one
          place.
        </p>
        <div className="home-actions">
          <Link className="auth-button" href="/photos">
            Explore Ideas
          </Link>
          <Link className="home-secondary-action" href="/professionals">
            Find a Professional
          </Link>
        </div>
      </section>

      <section className="page-card">
        <h2 className="page-title">Featured Sections</h2>
        <ul className="link-grid">
          {featuredCards.map((card) => (
            <li key={card.href}>
              <MediaCard 
                href={card.href} 
                title={card.title} 
                subtitle={card.subtitle} 
                image={card.image} 
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="page-card">
        <h2 className="page-title">Platform Overview</h2>
        <div className="stats-grid">
          {homeStats.map((item) => (
            <div key={item.label} className="stat-item">
              <p className="stat-value">{item.value}</p>
              <p className="stat-label">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-card">
        <h2 className="page-title">How It Works</h2>
        <ul className="link-grid">
          {workflowSteps.map((step) => (
            <li key={step.title} className="link-item">
              <h3 className="step-title">{step.title}</h3>
              <p className="step-text">{step.text}</p>
              <Link className="step-link" href={step.href}>
                {step.action}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-card">
        <h2 className="page-title">Quick Access</h2>
        <ul className="link-grid">
          {directoryLinks.map((item) => (
            <li key={item.href}>
              <Link className="link-item" href={item.href} style={{display: 'block'}}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-card home-cta">
        <h2 className="page-title">Ready to Start Your Next Space?</h2>
        <p className="home-intro">Join the platform to save ideas, organize decisions, and move your project forward with confidence.</p>
        <div className="home-actions">
          <Link className="auth-button" href="/signup">
            Create Account
          </Link>
          <Link className="home-secondary-action" href="/login">
            Sign In
          </Link>
        </div>
      </section>
    </div>
  );
}

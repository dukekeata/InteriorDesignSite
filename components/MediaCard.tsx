import Image from "next/image";
import Link from "next/link";
import { formatLabel } from "../lib/site-data";

export type MediaCardProps = {
  href: string;
  image: string;
  title: string;
  subtitle: string;
  priority?: boolean;
};

export function MediaCard({ href, image, title, subtitle, priority = false }: MediaCardProps) {
  // Determine if it's an external URL vs a local path
  const isExternal = image.startsWith("http");

  return (
    <Link className="media-link" href={href}>
      <div className="media-thumb-wrapper">
        {isExternal ? (
          <Image
            className="media-thumb"
            src={image}
            alt={`${title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
          />
        ) : (
          <img className="media-thumb" src={image} alt={`${title} preview`} loading={priority ? "eager" : "lazy"} />
        )}
      </div>
      <span className="media-content">
        <span className="media-title">{formatLabel(title)}</span>
        <span className="media-subtitle">{subtitle}</span>
      </span>
    </Link>
  );
}

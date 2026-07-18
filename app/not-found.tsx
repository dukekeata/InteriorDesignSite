import Link from "next/link";

export default function NotFound() {
  return (
    <div className="feedback-container">
      <h2>Page Not Found</h2>
      <p>We couldn't find the page you were looking for.</p>
      <Link href="/" className="auth-button">
        Return Home
      </Link>
    </div>
  );
}

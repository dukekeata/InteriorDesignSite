import { Inter, Outfit } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata = {
  title: "Interiors by McCoy",
  description: "Ideas, products, professionals, and stories",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="logo" href="/">
              <img className="logo-mark" src="/logo.png" alt="Interiors by McCoy logo" width={56} height={56} />
              <span className="logo-text">McCoy</span>
            </Link>
            
            <div style={{ flex: 1, maxWidth: "400px", position: "relative" }}>
              <input 
                type="text" 
                placeholder="Search ideas, products..." 
                className="auth-field" 
                style={{ width: "100%", padding: "10px 16px", borderRadius: "100px", background: "rgba(0,0,0,0.03)", border: "1px solid transparent" }} 
              />
            </div>

            <nav className="main-nav" aria-label="Primary">
              <Link href="/photos">Ideas</Link>
              <Link href="/products">Products</Link>
              <Link href="/professionals">Professionals</Link>
              <Link href="/magazine">Stories</Link>
              <div style={{ width: "1px", height: "24px", background: "var(--border)", margin: "0 8px" }} />
              <Link href="/login" style={{ fontWeight: "600" }}>Sign In</Link>
              <Link href="/signup" className="auth-button" style={{ padding: "8px 20px", width: "auto" }}>Join</Link>
            </nav>
          </div>
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}

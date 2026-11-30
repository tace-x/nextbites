import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Find your next favorite",
  description: "A little inspiration for your next meal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <header className="site-header">
          <nav className="navigation" aria-label="Main navigation">
            <Link className="brand" href="/" aria-label="NextBites home">
              <span className="brand-mark" aria-hidden="true">
                n
              </span>
              <span>nextbites</span>
            </Link>
            <div className="navigation-links">
              <Link className="navigation-link active" href="/">
                Recipes
              </Link>
              <a className="navigation-link" href="#about">
                About
              </a>
            </div>
            <a className="nav-cta" href="#recipes">
              Get inspired <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </header>
        {children}
        <footer className="site-footer" id="about">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              n
            </span>
            <span>nextbites</span>
          </Link>
          <p>A little more joy in your everyday cooking.</p>
          <span className="footer-note">Made for the love of good food.</span>
        </footer>
      </body>
    </html>
  );
}

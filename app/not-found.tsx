import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <section className="state-card">
        <p className="eyebrow">404 · LOST IN THE KITCHEN?</p>
        <h1>That recipe isn&apos;t on the menu.</h1>
        <p>
          It may have moved, or the link may be incorrect. Let&apos;s find you
          something delicious instead.
        </p>
        <Link className="hero-cta" href="/">
          Back to recipes <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="state-page">
      <section className="state-card">
        <p className="eyebrow">A LITTLE KITCHEN MIX-UP</p>
        <h1>We couldn&apos;t load this page.</h1>
        <p>Please try again. Your next favorite recipe is still here.</p>
        <div className="state-actions">
          <button className="hero-cta" type="button" onClick={reset}>
            Try again <span aria-hidden="true">↻</span>
          </button>
          <Link className="back-link" href="/">
            Back to recipes
          </Link>
        </div>
      </section>
    </main>
  );
}

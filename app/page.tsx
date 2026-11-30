import { RecipeCard } from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            A fresh take on everyday cooking
          </p>
          <h1>
            Find your
            <br />
            next <em>favorite.</em>
          </h1>
          <p className="hero-description">
            Good food doesn&apos;t need to be complicated. Find something
            delicious to make, whatever the day looks like.
          </p>
          <a className="hero-cta" href="#recipes">
            Explore recipes <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-note">
            <span className="note-avatars" aria-hidden="true">
              <span>J</span>
              <span>M</span>
              <span>A</span>
            </span>
            <span>
              Made for real life
              <small>and really good food</small>
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div
            className="hero-photo"
            role="img"
            aria-label="A table set with fresh pasta and herbs"
          />
          <div className="hero-photo-caption">
            <span className="caption-kicker">A little inspiration</span>
            <span>For wherever your appetite takes you.</span>
          </div>
          <span className="hero-sticker" aria-hidden="true">
            Good things
            <br />
            are cooking
            <span>✳</span>
          </span>
        </div>
      </section>

      <section className="recipe-section" id="recipes">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE GOOD STUFF</p>
            <h2>On the menu</h2>
            <p className="section-description">
              A few ideas for your next really good meal.
            </p>
          </div>
          <span className="recipe-count">
            {recipes.length} recipes <span aria-hidden="true">✳</span>
          </span>
        </div>

        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </main>
  );
}

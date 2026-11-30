import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({
  params,
}: PageProps<"/recipe/[id]">) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link className="back-link" href="/#recipes">
        <span aria-hidden="true">←</span> All recipes
      </Link>

      <section className="detail-hero">
        <div className="detail-copy">
          <p className="eyebrow">{recipe.category}</p>
          <h1>{recipe.title}</h1>
          <p className="detail-description">{recipe.description}</p>
          <div className="detail-meta">
            <span>
              <strong>{recipe.minutes}</strong> min
            </span>
            <span>{recipe.cuisine}</span>
            <span>{recipe.difficulty}</span>
            <span>
              <span className="detail-star" aria-hidden="true">
                ★
              </span>{" "}
              {recipe.rating.toFixed(1)}
            </span>
          </div>
        </div>
        <div
          className="detail-image"
          role="img"
          aria-label={recipe.title}
          style={{ backgroundImage: `url("${recipe.image}")` }}
        />
      </section>

      <section className="recipe-instructions">
        <div className="ingredients-panel">
          <p className="eyebrow">WHAT YOU&apos;LL NEED</p>
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>
                <span className="ingredient-check" aria-hidden="true">
                  ✓
                </span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>
        <div className="steps-panel">
          <p className="eyebrow">LET&apos;S GET COOKING</p>
          <h2>Method</h2>
          <ol className="steps-list">
            {recipe.steps.map((step, index) => (
              <li key={step}>
                <span className="step-number">{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

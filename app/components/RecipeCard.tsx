import Link from "next/link";
import type { Recipe } from "../data/recipes";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipe/${recipe.id}`}
      className="recipe-card-link"
      aria-label={`View recipe: ${recipe.title}`}
    >
      <article className="recipe-card">
        <div
          className="recipe-image"
          role="img"
          aria-label={recipe.title}
          style={{ backgroundImage: `url("${recipe.image}")` }}
        >
          <span className="recipe-category">{recipe.category}</span>
          <span className="recipe-rating">
            <span aria-hidden="true">★</span> {recipe.rating.toFixed(1)}
          </span>
        </div>
        <div className="recipe-card-content">
          <p className="recipe-meta">
            <span>{recipe.minutes} min</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.cuisine}</span>
          </p>
          <h3>{recipe.title}</h3>
          <p className="recipe-description">{recipe.description}</p>
          <div className="recipe-card-footer">
            <span>{recipe.difficulty}</span>
            <span className="recipe-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

"use client";

import { useState } from "react";
import { RecipeCard } from "./RecipeCard";
import type { Recipe } from "../data/recipes";

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matchingRecipes = recipes.filter(
    (recipe) =>
      recipe.title.toLowerCase().includes(normalizedQuery) ||
      recipe.cuisine.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <label className="recipe-search">
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
        <span className="sr-only">Search recipes by name or cuisine</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by recipe or cuisine..."
        />
        <span className="search-hint">Title · cuisine</span>
      </label>

      {matchingRecipes.length > 0 ? (
        <div className="recipe-grid" aria-live="polite">
          {matchingRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="no-recipes" role="status">
          No recipes match “{query}”. Try a different name or cuisine.
        </p>
      )}
    </>
  );
}

export type Recipe = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  cuisine: string;
  category: string;
  difficulty: string;
  rating: number;
  image: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "lemon-herb-pasta",
    title: "Lemon herb pasta",
    description: "Silky lemon sauce, fresh herbs, and a little parmesan.",
    minutes: 20,
    cuisine: "Italian",
    category: "Quick & easy",
    difficulty: "Easy",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "12 oz linguine",
      "2 tbsp olive oil",
      "2 garlic cloves, finely sliced",
      "1 lemon, zested and juiced",
      "1/2 cup finely grated parmesan",
      "1/3 cup chopped fresh parsley",
      "Salt and black pepper",
    ],
    steps: [
      "Cook the linguine in salted boiling water until just al dente. Reserve a cup of pasta water, then drain.",
      "Warm the olive oil in a large pan over medium-low heat. Add the garlic and cook until fragrant, about one minute.",
      "Add the lemon zest, lemon juice, parmesan, and a splash of pasta water. Stir until a glossy sauce forms.",
      "Toss in the pasta and parsley. Add more pasta water as needed, season with salt and pepper, and serve warm.",
    ],
  },
  {
    id: "crispy-salmon-bowl",
    title: "Crispy salmon bowl",
    description: "Golden salmon with cucumber, rice, and a bright sesame dressing.",
    minutes: 30,
    cuisine: "Japanese-inspired",
    category: "Fresh & feel-good",
    difficulty: "Easy",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "2 salmon fillets, skin on",
      "1 cup short-grain rice",
      "1 small cucumber, thinly sliced",
      "1 avocado, sliced",
      "2 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 tsp toasted sesame oil",
      "1 tsp sesame seeds",
    ],
    steps: [
      "Rinse the rice until the water runs clear, then cook according to the package directions.",
      "Pat the salmon dry and season with salt. Place skin-side down in a hot oiled pan and cook until crisp, then flip and finish cooking.",
      "Whisk the soy sauce, rice vinegar, and sesame oil together in a small bowl.",
      "Divide the rice between bowls. Add cucumber, avocado, and salmon, then drizzle with dressing and sprinkle with sesame seeds.",
    ],
  },
  {
    id: "roasted-tomato-soup",
    title: "Roasted tomato soup",
    description: "Jammy oven-roasted tomatoes blended into a cozy bowl.",
    minutes: 45,
    cuisine: "Mediterranean",
    category: "Comfort food",
    difficulty: "Easy",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "2 lb ripe tomatoes, halved",
      "1 yellow onion, cut into wedges",
      "4 garlic cloves, peeled",
      "2 tbsp olive oil",
      "2 cups vegetable broth",
      "1/4 cup heavy cream",
      "Fresh basil leaves",
      "Salt and black pepper",
    ],
    steps: [
      "Heat the oven to 425°F. Arrange the tomatoes, onion, and garlic on a baking sheet, drizzle with olive oil, and season.",
      "Roast for 30 minutes, until the tomatoes are soft and their edges are caramelized.",
      "Transfer the vegetables and their juices to a pot. Add the broth and simmer for five minutes.",
      "Blend until smooth, stir in the cream, and season to taste. Serve with fresh basil.",
    ],
  },
  {
    id: "green-goddess-wrap",
    title: "Green goddess wrap",
    description: "Crunchy greens and creamy herby dressing, all wrapped up.",
    minutes: 15,
    cuisine: "Californian",
    category: "Quick & easy",
    difficulty: "Easy",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "2 large flour tortillas",
      "1 ripe avocado",
      "1/2 cup plain Greek yogurt",
      "1 tbsp lemon juice",
      "2 tbsp chopped fresh herbs",
      "2 cups shredded romaine",
      "1/2 cucumber, sliced",
      "1/2 cup chickpeas, rinsed",
    ],
    steps: [
      "Mash the avocado with the yogurt, lemon juice, herbs, and a pinch of salt until creamy.",
      "Warm the tortillas briefly in a dry pan so they are easy to fold.",
      "Spread the green dressing down the center of each tortilla. Top with romaine, cucumber, and chickpeas.",
      "Fold in the sides, roll tightly, and cut each wrap in half to serve.",
    ],
  },
  {
    id: "chickpea-coconut-curry",
    title: "Chickpea coconut curry",
    description: "A gently spiced, creamy curry made for weeknight dinners.",
    minutes: 35,
    cuisine: "Indian-inspired",
    category: "Plant-powered",
    difficulty: "Easy",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "1 tbsp coconut oil",
      "1 yellow onion, diced",
      "2 tbsp mild curry paste",
      "2 garlic cloves, minced",
      "2 cans chickpeas, drained",
      "1 can coconut milk",
      "2 cups baby spinach",
      "1 lime, cut into wedges",
      "Cooked rice, for serving",
    ],
    steps: [
      "Heat the coconut oil in a deep pan over medium heat. Add the onion and cook until soft, about five minutes.",
      "Stir in the curry paste and garlic and cook for one minute until fragrant.",
      "Add the chickpeas and coconut milk. Bring to a gentle simmer and cook for 15 minutes, stirring occasionally.",
      "Fold in the spinach until wilted. Serve over rice with lime wedges.",
    ],
  },
  {
    id: "berry-yogurt-pancakes",
    title: "Berry yogurt pancakes",
    description: "Fluffy golden pancakes with tangy yogurt and fresh berries.",
    minutes: 25,
    cuisine: "American",
    category: "Something sweet",
    difficulty: "Easy",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=85",
    ingredients: [
      "1 1/2 cups all-purpose flour",
      "2 tbsp sugar",
      "2 tsp baking powder",
      "1 cup plain yogurt",
      "2 eggs",
      "1/2 cup milk",
      "1 cup mixed berries",
      "Butter, for the pan",
      "Maple syrup, for serving",
    ],
    steps: [
      "Whisk together the flour, sugar, and baking powder in a large bowl.",
      "In another bowl, whisk the yogurt, eggs, and milk. Fold the wet ingredients into the dry ingredients until just combined.",
      "Melt a little butter in a non-stick pan over medium heat. Spoon in batter and scatter a few berries on top.",
      "Flip when bubbles appear and the edges look set. Cook until golden on both sides and serve with maple syrup.",
    ],
  },
];

export function getRecipe(id: string) {
  return recipes.find((recipe) => recipe.id === id);
}

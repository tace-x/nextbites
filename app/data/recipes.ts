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
  },
];

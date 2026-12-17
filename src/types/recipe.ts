export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface RecipeContent {
  ingredients: string[];
  steps: string[];
}

export type Difficulty = "Лесно" | "Средно" | "Трудно";

export type Category =
  | "Салати"
  | "Основни"
  | "Тестени"
  | "Супи"
  | "Десерти"
  | "Скара"
  | "Разядки"
  | "Закуски"
  | "Мезета";

export type FilterOption = "Всички" | "Любими" | Category;

export interface Recipe {
  id: number;
  title: string;
  cat: Category;
  difficulty: Difficulty;
  prepTime: number;
  nutrition: Nutrition;
  img: string;
  desc: string;
  videoLink: string;
  recipe: RecipeContent;
}
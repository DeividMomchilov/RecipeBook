import type { Category } from "../types/recipe";

export const categoryIcons = {
  Всички: "📋",
  Салати: "🥗",
  Основни: "🍲",
  Тестени: "🥧",
  Супи: "🥣",
  Десерти: "🍰",
  Скара: "🔥",
  Разядки: "🫙",
  Закуски: "🍳",
  Мезета: "🥓",
} satisfies Record<Category | "Всички", string>;
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number");
}

function loadFavorites(storageKey: string): number[] {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [];

  try {
    const parsed: unknown = JSON.parse(saved);
    return isNumberArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useFavorites(storageKey = "favoriteRecipes") {
  const [favorites, setFavorites] = useState<number[]>(() => loadFavorites(storageKey));

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
  }, [favorites, storageKey]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.includes(id);

      if (isAlreadyFavorite) {
        toast.info("Рецептата е премахната от любими! 🤍");
        return prev.filter((fid) => fid !== id);
      }
      else {
        toast.success("Успешно добавено в любими! ❤️");
        return [...prev, id];
      }
    });
  };

  return { favorites, toggleFavorite };
}
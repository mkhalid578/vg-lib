import { useEffect, useState } from "react";
import { favoritesService } from "../api/favoritesService";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  useEffect(() => {
    favoritesService.getFavorites()
      .then((ids) => setFavorites(new Set(ids)))
      .catch(console.error);
  }, []);

  const toggleFavorite = async (gameId: number) => {
    if (favorites.has(gameId)) {
      await favoritesService.removeFavorite(gameId);
      setFavorites((prev) => { const next = new Set(prev); next.delete(gameId); return next; });
    } else {
      await favoritesService.addFavorite(gameId);
      setFavorites((prev) => new Set(prev).add(gameId));
    }
  };

  return { favorites, toggleFavorite };
}

import { supabase } from "../lib/supabase";

export const favoritesService = {
  async getFavorites(): Promise<number[]> {
    const { data, error } = await supabase
      .from("favorites")
      .select("game_id");
    if (error) throw error;
    return data.map((row) => row.game_id);
  },

  async addFavorite(gameId: number): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    const { error } = await supabase
      .from("favorites")
      .insert({ game_id: gameId, user_id: user!.id });
    if (error) throw error;
  },

  async removeFavorite(gameId: number): Promise<void> {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("game_id", gameId);
    if (error) throw error;
  },
};

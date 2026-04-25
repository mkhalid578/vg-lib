import axios from "axios";
import { Game } from "../data/games";
import { Requirements } from "../data/requirements";

export const gamesService = {
  getGames(): Promise<Game[]> {
    return axios.get<Game[]>("/api/games?sort-by=popularity").then((res) => res.data);
  },

  getRequirements(id: number): Promise<Requirements> {
    return axios.get<Requirements>(`/api/game?id=${id}`).then((res) => res.data);
  },
};

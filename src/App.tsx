import React, { useEffect, useState } from "react";
import "./App.css";
import GameCard from "./components/GameCard";
import GameModal from "./components/GameModal";
import { Game } from "./data/games";
import axios from "axios";

const API_URL = "/api/games?sort-by=popularity";

export default function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);


  useEffect(() => {
    axios.get<Game[]>(API_URL)
      .then((res) => {
        setGames(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const genres = ["All", ...Array.from(new Set(games.map((g) => g.genre))).sort()];

  const filtered = games.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(search.toLowerCase()) ||
      game.short_description.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === "All" || game.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">GameVault</h1>
        <p className="subtitle">Discover free-to-play games</p>
      </header>

      <div className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search games..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {!loading && !error && (
          <div className="genre-filters">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`filter-btn ${selectedGenre === genre ? "active" : ""}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <p className="status-msg">Loading games...</p>}
      {error && <p className="status-msg error">Error: {error}</p>}

      {!loading && !error && (
        <main className="grid">
          {filtered.length > 0 ? (
            filtered.map((game) => (
              <GameCard key={game.id} game={game} onClick={() => setSelectedGame(game)} />
            ))
          ) : (
            <p className="no-results">No games found.</p>
          )}
        </main>
      )}
      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </div>
  );
}

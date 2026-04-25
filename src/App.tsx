import React, { useEffect, useState } from "react";
import "./App.css";
import GameCard from "./components/GameCard";
import GameModal from "./components/GameModal";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import { Game } from "./data/games";
import { gamesService } from "./api/gamesService";
import { useAuth } from "./context/AuthContext";
import { useFavorites } from "./hooks/useFavorites";

export default function App() {
  const { isAuthenticated, username, logout } = useAuth();
  const { favorites, toggleFavorite } = useFavorites();
  const [authView, setAuthView] = useState<"login" | "signup">("login");

  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    gamesService.getGames()
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return authView === "signup"
      ? <SignupPage onSwitchToLogin={() => setAuthView("login")} />
      : <LoginPage onSwitchToSignup={() => setAuthView("signup")} />;
  }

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
        <div className="header-user">
          <span className="header-username">Hi {username}</span>
          <button className="logout-btn" onClick={logout}>Sign out</button>
        </div>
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
              <GameCard
                key={game.id}
                game={game}
                isFavorite={favorites.has(game.id)}
                onToggleFavorite={toggleFavorite}
                onClick={() => setSelectedGame(game)}
              />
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

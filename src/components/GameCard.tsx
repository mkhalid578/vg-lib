import React from "react";
import { Game } from "../data/games";
import "./GameCard.css";

interface Props {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (gameId: number) => void;
  onClick: () => void;
}

export default function GameCard({ game, isFavorite, onToggleFavorite, onClick }: Props) {
  return (
    <div className="game-card" onClick={onClick}>
      <div className="game-cover">
        <img src={game.thumbnail} alt={game.title} />
        <span className="game-year">{game.release_date.slice(0, 4)}</span>
        <button
          className={`fav-btn ${isFavorite ? "fav-btn--active" : ""}`}
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(game.id); }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="game-info">
        <h3 className="game-title">{game.title}</h3>
        <div className="game-meta">
          <span className="genre-badge">{game.genre}</span>
          <span className="platform">{game.platform}</span>
          <span className="platform">{game.status}</span>
        </div>
        <p className="game-description">{game.short_description}</p>
        <div className="game-footer">
          <span className="developer">{game.developer}</span>
        </div>
      </div>
    </div>
  );
}

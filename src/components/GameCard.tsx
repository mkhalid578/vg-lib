import React from "react";
import { Game } from "../data/games";
import "./GameCard.css";

interface Props {
  game: Game;
  onClick: () => void;
}

export default function GameCard({ game, onClick }: Props) {
  return (
    <div className="game-card" onClick={onClick}>
      <div className="game-cover">
        <img src={game.thumbnail} alt={game.title} />
        <span className="game-year">{game.release_date.slice(0, 4)}</span>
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

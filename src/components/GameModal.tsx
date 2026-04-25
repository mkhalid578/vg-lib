import React, { useEffect } from "react";
import { Game } from "../data/games";
import "./GameModal.css";
import GameRequirements from "./GameRequirements";

interface Props {
  game: Game;
  onClose: () => void;
}

export default function GameModal({ game, onClose }: Props) {

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-cover">
          <img src={game.thumbnail} alt={game.title} />
        </div>
        <div className="modal-body">
          <h2 className="modal-title">{game.title}</h2>
          <div className="modal-meta">
            <span className="genre-badge">{game.genre}</span>
            <span className="modal-chip">{game.platform}</span>
            <span className="modal-chip">{game.status}</span>
          </div>
          <p className="modal-description">{game.short_description}</p>
          <div className="modal-details">
            <div className="detail-row">
              <span className="detail-label">Developer</span>
              <span className="detail-value">{game.developer}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Publisher</span>
              <span className="detail-value">{game.publisher}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Released</span>
              <span className="detail-value">{game.release_date}</span>
            </div>
          </div>
          <GameRequirements id={game.id} />
          <a className="modal-link" href={game.game_url} target="_blank" rel="noopener noreferrer">
            Play Free →
          </a>
        </div>
      </div>
    </div>
  );
}

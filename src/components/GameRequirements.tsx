import { useEffect, useState } from "react";
import React from "react";
import { Requirements } from "../data/requirements";
import "./GameRequirements.css";
import { gamesService } from "../api/gamesService";

interface Props {
  id: number;
}

export default function GameRequirements({ id }: Props) {

  const [req, setReq] = useState<Requirements>();

  const Circle = (color: string) => {
  const circleStyle = {
    width: '8px',
    height: '8px',
    backgroundColor: color,
    borderRadius: '50%',
    display: 'inline-block'
  };

  return <div style={circleStyle} />;
};

  useEffect(() => {
    gamesService.getRequirements(id)
      .then((data) => setReq(data))
      .catch(console.error);
  }, [id]);

  return (
    
    <div className="game-requirement">
  {req?.minimum_system_requirements ? (
    <>
      <div className="req-row"><span className="req-label">OS</span><span className="req-value">{req.minimum_system_requirements.os}</span></div>
      <div className="req-row"><span className="req-label">Memory</span><span className="req-value">{req.minimum_system_requirements.memory}</span></div>
      <div className="req-row"><span className="req-label">Graphics</span><span className="req-value">{req.minimum_system_requirements.graphics}</span></div>
      <div className="req-row"><span className="req-label">Status: {req?.status === "Live" ? Circle("green") : Circle("red")}</span></div>
    </>
  ) : <span className="req-value">No Requirements Found</span>}
</div>
  );
}

import { useEffect, useState } from "react";
import React from "react";
import { Requirements } from "../data/requirements";
import "./GameCard.css";
import axios from "axios";

interface Props {
  id: number;
}

export default function GameRequirements({ id }: Props) {

    const [req, setReq] = useState<Requirements>();

    useEffect(() => {
    axios.get<Requirements>(`/api/game?id=${id}`)
      .then((res) => {
        console.log(res.data)
        setReq(res.data);
      })
      .catch((err) => {
        console.log(err)
      });
  }, [id]);

  return (
    <div>
        <span>
            {req?.minimum_system_requirements.graphics}
        </span>
    </div>
  );
}

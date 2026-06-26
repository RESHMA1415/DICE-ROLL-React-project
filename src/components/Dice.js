import React, { useState } from "react";
import "./Dice.css";

import dice1 from "../images/Dice1.JPG";
import dice2 from "../images/Dice2.JPG";
import dice3 from "../images/Dice3.JPG";
import dice4 from "../images/Dice4.JPG";
import dice5 from "../images/Dice5.JPG";
import dice6 from "../images/Dice6.JPG";

function Dice() {

  const images = [dice1, dice2, dice3, dice4, dice5, dice6];

  const [dice, setDice] = useState(dice1);
  const [number, setNumber] = useState(1);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {

    setRolling(true);

    setTimeout(() => {

      const randomNumber = Math.floor(Math.random() * 6);

      setDice(images[randomNumber]);
      setNumber(randomNumber + 1);

      setRolling(false);

    }, 1000);

  };

  return (
    <div className="container">

      <h1>🎲 Dice Roll Game 🎲</h1>

      <img src={dice} alt="Dice" className="dice" />

      <h2>You Rolled : {number}</h2>

      <button onClick={rollDice} disabled={rolling}>
        {rolling ? "🎲 Rolling..." : "🎲 Roll Dice"}
      </button>

    </div>
  );
}

export default Dice;
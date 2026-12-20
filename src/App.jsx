import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = () => {
    // Check whether the input is empty or invalid
    if (number.trim() === "" || !Number.isFinite(Number(number))) {
      setResult("Not a valid number!");
      return;
    }

    const value = Number(number);

    // Check whether the number is even or odd
    if (value % 2 === 0) {
      setResult(`The number ${number} is even!`);
    } else {
      setResult(`Oops, ${number} is odd!`);
    }
  };

  return (
    <div className="app">
      <div className="checker">
        <h1>Even or Odd Checker</h1>

        <input
          type="text"
          name="number"
          placeholder="Enter a number"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
        />

        <button onClick={handleCheck}>Check</button>

        {result && <p className="result">{result}</p>}
      </div>
    </div>
  );
}

export default App;
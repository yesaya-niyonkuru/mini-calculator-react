import { useState } from "react";

function App() {
  const [firstNumber, setFirstNumber] = useState(0);
  const [secondNumber, setSecondNumber] = useState(0);
  const [result, setResult] = useState(0);

  return (
    <div>
      <input
        type="text"
        value={firstNumber}
        onChange={(e) => {
          setFirstNumber(Number(e.target.value));
        }}
        placeholder="First number"
      />
      <input
        type="text"
        value={secondNumber}
        onChange={(e) => {
          setSecondNumber(Number(e.target.value));
        }}
        placeholder="Second number"
      />

      <button
        onClick={() => {
          setResult(firstNumber + secondNumber);
        }}
      >
        Add
      </button>

      <p>Result: {result}</p>
    </div>
  );
}

export default App;

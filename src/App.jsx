import { useState } from "react";

function App() {
  const [firstNumber, setFirstNumber] = useState(0);
  const [secondNumber, setSecondNumber] = useState(0);
  const [result, setResult] = useState(0);
  const [operator, setOperator] = useState("");

  function calculate(operator) {
    if (operator === "add") {
      setResult(firstNumber + secondNumber);
    }
    if (operator === "sub") {
      setResult(firstNumber - secondNumber);
    }
  }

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

      <label htmlFor="">
        Operator:
        <select
          name=""
          id=""
          onChange={(e) => {
            setOperator(e.target.value);
          }}
        >
          <option value="add">Add</option>
          <option value="sub">Sub</option>
        </select>
      </label>

      <button
        onClick={() => {
          calculate(operator);
        }}
      >
        Calculate
      </button>

      <p>Result: {result}</p>
    </div>
  );
}

export default App;

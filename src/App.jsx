import { useState } from "react";
import Display from "./components/Display";
import ButtonGrid from "./components/ButtonGrid";
import { evaluateExpression } from "./utils/mathEngine";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleButtonClick = (value) => {
    if (value === "AC") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      const res = evaluateExpression(expression);
      setResult(res);
      return;
    }

    setExpression((prev) => prev + value);
  };

  return (
    <div className="calculator-container">
      <Display expression={expression} result={result} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;

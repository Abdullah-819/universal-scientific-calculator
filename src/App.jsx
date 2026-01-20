import { useEffect, useState } from "react";
import Display from "./components/Display";
import ButtonGrid from "./components/ButtonGrid";
import { evaluateExpression } from "./utils/mathEngine";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleInput = (value) => {
    if (value === "AC") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setExpression((p) => p.slice(0, -1));
      return;
    }

    if (value === "=") {
      setResult(evaluateExpression(expression));
      return;
    }

    if (["sin", "cos", "tan", "log", "ln"].includes(value)) {
      setExpression((p) => p + value + "(");
      return;
    }

    if (value === "π") {
      setExpression((p) => p + "pi");
      return;
    }

    if (value === "e") {
      setExpression((p) => p + "e");
      return;
    }

    setExpression((p) => p + value);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (!isNaN(e.key)) handleInput(e.key);
      if (["+", "-", "*", "/", "%", ".", "^"].includes(e.key)) handleInput(e.key);
      if (e.key === "Enter") handleInput("=");
      if (e.key === "Backspace") handleInput("DEL");
      if (e.key === "Escape") handleInput("AC");
      if (e.key === "(" || e.key === ")" || e.key === "[" || e.key === "]" || e.key === "{" || e.key === "}") handleInput(e.key);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expression]);

  return (
    <div className="app-root">
      <div className="calculator">
        <Display expression={expression} result={result} />
        <ButtonGrid onButtonClick={handleInput} />
      </div>
    </div>
  );
}

export default App;

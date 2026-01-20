import { useState, useEffect } from "react";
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

  // ⌨️ Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      // Numbers
      if (!isNaN(key)) {
        handleButtonClick(key);
        return;
      }

      // Operators
      if (["+", "-", "*", "/", "%", "."].includes(key)) {
        handleButtonClick(key);
        return;
      }

      // Enter = Calculate
      if (key === "Enter") {
        e.preventDefault();
        handleButtonClick("=");
        return;
      }

      // Backspace = Delete
      if (key === "Backspace") {
        handleButtonClick("DEL");
        return;
      }

      // Escape = Clear
      if (key === "Escape") {
        handleButtonClick("AC");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expression]);

  return (
    <div className="calculator-container">
      <Display expression={expression} result={result} />
      <ButtonGrid onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;

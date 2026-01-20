import { useEffect, useState } from "react";
import Display from "./components/Display";
import ButtonGrid from "./components/ButtonGrid";
import { evaluateExpression, setAngleMode } from "./utils/mathEngine";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [angleMode, setMode] = useState("DEG");

  useEffect(() => {
    setAngleMode(angleMode);
  }, [angleMode]);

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
  try {
    if (expression.startsWith("mean(")) {
      const nums = expression
        .replace("mean(", "")
        .replace(")", "")
        .split(",")
        .map(Number);
      setResult(nums.reduce((a, b) => a + b, 0) / nums.length);
      return;
    }

    if (expression.startsWith("median(")) {
      const nums = expression
        .replace("median(", "")
        .replace(")", "")
        .split(",")
        .map(Number)
        .sort((a, b) => a - b);
      const mid = Math.floor(nums.length / 2);
      setResult(
        nums.length % 2
          ? nums[mid]
          : (nums[mid - 1] + nums[mid]) / 2
      );
      return;
    }

    if (expression.startsWith("mode(")) {
      const nums = expression
        .replace("mode(", "")
        .replace(")", "")
        .split(",")
        .map(Number);
      const freq = {};
      nums.forEach((n) => (freq[n] = (freq[n] || 0) + 1));
      setResult(
        Object.keys(freq).reduce((a, b) =>
          freq[a] > freq[b] ? a : b
        )
      );
      return;
    }

    setResult(evaluateExpression(expression));
  } catch {
    setResult("Error");
  }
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
      if ("()[]{}".includes(e.key)) handleInput(e.key);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expression]);

  return (
    <div className="app-root">
      <div className="calculator">
        <div className="top-bar">
          <button
            className="mode-toggle"
            onClick={() => setMode((m) => (m === "DEG" ? "RAD" : "DEG"))}
          >
            {angleMode}
          </button>
        </div>

        <Display expression={expression} result={result} />
        <ButtonGrid onButtonClick={handleInput} />
      </div>
    </div>
  );
}

export default App;

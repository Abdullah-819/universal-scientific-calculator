import { useEffect, useState } from "react";
import Display from "./components/Display";
import ButtonGrid from "./components/ButtonGrid";
import MenuBar from "./components/MenuBar";
import { evaluateExpression } from "./utils/mathEngine";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("Basic");

const operators = ["+", "-", "*", "/", "%", "^"];

const handleButtonClick = (value) => {
  // CLEAR
  if (value === "AC") {
    setExpression("");
    setResult("");
    return;
  }

  // DELETE
  if (value === "DEL") {
    setExpression((p) => p.slice(0, -1));
    return;
  }

  // BASE MODE
  if (mode === "Base" && ["BIN", "OCT", "HEX", "DEC"].includes(value)) {
    const n = parseInt(expression || "0", 10);
    if (isNaN(n)) {
      setResult("Error");
      return;
    }

    if (value === "BIN") setResult(n.toString(2));
    if (value === "OCT") setResult(n.toString(8));
    if (value === "HEX") setResult(n.toString(16).toUpperCase());
    if (value === "DEC") setResult(n.toString(10));
    return;
  }

  // EQUALS
  if (value === "=") {
    if (mode === "Stats") {
      try {
        if (expression.startsWith("mean(")) {
          const nums = expression.slice(5, -1).split(",").map(Number);
          setResult(nums.reduce((a, b) => a + b, 0) / nums.length);
          return;
        }

        if (expression.startsWith("median(")) {
          const nums = expression
            .slice(7, -1)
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
          const nums = expression.slice(5, -1).split(",").map(Number);
          const freq = {};
          nums.forEach((n) => (freq[n] = (freq[n] || 0) + 1));
          setResult(
            Object.keys(freq).reduce((a, b) =>
              freq[a] > freq[b] ? a : b
            )
          );
          return;
        }
      } catch {
        setResult("Error");
        return;
      }
    }

    setResult(evaluateExpression(expression));
    return;
  }

  // STATS FUNCTION BUTTONS
  if (mode === "Stats" && ["mean", "median", "mode"].includes(value)) {
    setExpression(value + "(");
    return;
  }

  // AUTO-BRACKETS
  if (value === "(") {
  setExpression((p) => p + "(");
  return;
}


  // PREVENT INVALID START
  if (
    expression === "" &&
    operators.includes(value)
  ) {
    return;
  }

  const lastChar = expression.slice(-1);

  // PREVENT DOUBLE OPERATORS
  if (
    operators.includes(lastChar) &&
    operators.includes(value)
  ) {
    return;
  }

  // PREVENT DOUBLE DOTS
  if (value === ".") {
    const lastNumber = expression.split(/[\+\-\*\/\%\^]/).pop();
    if (lastNumber.includes(".")) return;
  }

  setExpression((p) => p + value);
};

  // ⌨️ KEYBOARD SUPPORT (FULL)
  useEffect(() => {
   const onKeyDown = (e) => {
  if (e.key === "Shift") return;

  const k = e.key;
      if (!isNaN(k)) handleButtonClick(k);
      else if (["b","o","h","d"].includes(k.toLowerCase()) && mode === "Base") {
  if (k.toLowerCase() === "b") handleButtonClick("BIN");
  if (k.toLowerCase() === "o") handleButtonClick("OCT");
  if (k.toLowerCase() === "h") handleButtonClick("HEX");
  if (k.toLowerCase() === "d") handleButtonClick("DEC");
}
      else if ("+-*/%^.,()[]{}".includes(k)) handleButtonClick(k);
      else if (k === "Enter") handleButtonClick("=");
      else if (k === "Backspace") handleButtonClick("DEL");
      else if (k === "Escape") handleButtonClick("AC");
      else if (/[a-zA-Z]/.test(k)) {
        setExpression((p) => p + k);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expression, mode]);

  return (
    <div className="app-root">
      <div className="calculator">
        <MenuBar activeMode={mode} setActiveMode={setMode} />
        <Display expression={expression} result={result} />
        <ButtonGrid mode={mode} onButtonClick={handleButtonClick} />
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import Display from "./components/Display";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  return (
    <div className="calculator-container">
      <Display expression={expression} result={result} />
    </div>
  );
}

export default App;

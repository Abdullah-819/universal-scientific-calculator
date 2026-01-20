import { evaluateExpression, setAngleMode } from "./utils/mathEngine";

function App() {
  setAngleMode("DEG");

  console.log(evaluateExpression("2 + 2"));
  console.log(evaluateExpression("sin(30)"));

  return <h1>Universal Scientific Calculator</h1>;
}

export default App;

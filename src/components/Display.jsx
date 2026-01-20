// src/components/Display.jsx

const Display = ({ expression, result }) => {
  return (
    <div className="calculator-display">
      <div className="calculator-expression">
        {expression || "0"}
      </div>

      <div className="calculator-result">
        {result}
      </div>
    </div>
  );
};

export default Display;

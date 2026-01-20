import Button from "./Button";

const scientificButtons = [
  "sin", "cos", "tan", "log",
  "ln", "π", "e", "^"
];

const bracketButtons = [
  "(", ")", "[", "]",
  "{", "}"
];

const controlButtons = ["AC", "DEL", "%", "/"];

const numberButtons = [
  "7", "8", "9", "*",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "="
];

const ButtonGrid = ({ onButtonClick }) => {
  return (
    <div className="button-grid">
      
      {/* Scientific */}
      {scientificButtons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          type="scientific"
          onClick={onButtonClick}
        />
      ))}

      {/* Brackets */}
      {bracketButtons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          type="bracket"
          onClick={onButtonClick}
        />
      ))}

      {/* Controls */}
      {controlButtons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          type="control"
          onClick={onButtonClick}
        />
      ))}

      {/* Numbers & Operators */}
      {numberButtons.map((btn) => (
        <Button
          key={btn}
          label={btn}
          type={
            btn === "="
              ? "equal"
              : btn === "0"
              ? "zero"
              : isNaN(btn)
              ? "operator"
              : "default"
          }
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};

export default ButtonGrid;
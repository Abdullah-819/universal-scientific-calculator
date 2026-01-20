import Button from "./Button";

const buttons = [
  "sin","cos","tan","log",
  "ln","π","e","^",
  "(" ,")","[","]",
  "{","}","AC","DEL",
  "%","/","7","8",
  "9","*","4","5",
  "6","-","1","2",
  "3","+","0",".",
  "="
];

const ButtonGrid = ({ onButtonClick }) => {
  return (
    <div className="button-grid">
      {buttons.map((b) => (
        <Button
          key={b}
          label={b}
          type={
            b === "=" ? "equal" :
            b === "AC" || b === "DEL" ? "control" :
            ["sin","cos","tan","log","ln","π","e"].includes(b) ? "scientific" :
            ["(","[","{",")","]","}"].includes(b) ? "bracket" :
            isNaN(b) ? "operator" : "default"
          }
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};

export default ButtonGrid;

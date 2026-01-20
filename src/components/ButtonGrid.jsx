import Button from "./Button";

const basicButtons = [
  "AC", "DEL", "%", "/",
  "7","8","9","*",
  "4","5","6","-",
  "1","2","3","+",
  "0",".","=",
];

const scientificButtons = [
  "sin","cos","tan","log",
  "ln","π","e","^",
  "(" ,")","[","]"
];

const statsButtons = [
  "mean","median","mode",
  "(" ,")",","
];

const baseButtons = [
  "BIN","OCT","HEX","DEC"
];

const getButtonsByMode = (mode) => {
  switch (mode) {
    case "Scientific":
      return [...scientificButtons, ...basicButtons];
    case "Stats":
      return [...statsButtons, ...basicButtons];
    case "Base":
      return [...baseButtons, ...basicButtons];
    case "Basic":
    default:
      return basicButtons;
  }
};

const ButtonGrid = ({ mode, onButtonClick }) => {
  const buttons = getButtonsByMode(mode);

  return (
    <div className="button-grid">
      {buttons.map((btn, index) => (
        <Button
          key={`${btn}-${index}`}
          label={btn}
          type={
            btn === "=" ? "equal" :
            btn === "AC" || btn === "DEL" ? "control" :
            isNaN(btn) && btn.length > 1 ? "scientific" :
            isNaN(btn) ? "operator" : "default"
          }
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};

export default ButtonGrid;

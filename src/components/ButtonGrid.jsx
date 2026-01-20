import Button from "./Button";

const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "=", "+"
];

const ButtonGrid = ({ onButtonClick }) => {
  return (
    <div className="button-grid">
      {buttons.map((btn, index) => (
        <Button
          key={index}
          label={btn}
          onClick={onButtonClick}
          type={btn === "=" ? "equal" : "default"}
        />
      ))}
    </div>
  );
};
export default ButtonGrid;

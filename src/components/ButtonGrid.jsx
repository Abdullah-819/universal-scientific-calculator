// src/components/ButtonGrid.jsx

import Button from "./Button";

const buttons = [
  { label: "AC", type: "control" },
  { label: "DEL", type: "control" },
  { label: "%", type: "operator" },
  { label: "/", type: "operator" },

  { label: "7" },
  { label: "8" },
  { label: "9" },
  { label: "*", type: "operator" },

  { label: "4" },
  { label: "5" },
  { label: "6" },
  { label: "-", type: "operator" },

  { label: "1" },
  { label: "2" },
  { label: "3" },
  { label: "+", type: "operator" },

  { label: "0", type: "zero" },
  { label: "." },
  { label: "=", type: "equal" },
];

const ButtonGrid = ({ onButtonClick }) => {
  return (
    <div className="button-grid">
      {buttons.map((btn, index) => (
        <Button
          key={index}
          label={btn.label}
          type={btn.type}
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};

export default ButtonGrid;

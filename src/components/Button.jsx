// src/components/Button.jsx

const Button = ({ label, onClick, type = "default" }) => {
  return (
    <button
      className={`calc-btn ${type}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
};

export default Button;

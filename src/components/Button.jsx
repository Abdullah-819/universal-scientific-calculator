const Button = ({ label, onClick, type }) => {
  return (
    <button
      className={`calc-btn ${type} ${label === "0" ? "zero" : ""}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
};

export default Button;

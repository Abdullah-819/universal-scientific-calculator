const modes = ["Basic", "Scientific", "Stats", "Base"];

const MenuBar = ({ activeMode, setActiveMode }) => {
  return (
    <div className="menu-bar">
      {modes.map((mode) => (
        <button
          key={mode}
          className={`menu-btn ${activeMode === mode ? "active" : ""}`}
          onClick={() => setActiveMode(mode)}
        >
          {mode}
        </button>
      ))}
    </div>
  );
};

export default MenuBar;

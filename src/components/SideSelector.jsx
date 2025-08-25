import "../App.css";

export default function SideSelector({ value, onChange }) {
  return (
    <div className="side-selector">
      <label className="radio-label">
        <input
          type="radio"
          name="side"
          value="BUY"
          checked={value === "BUY"}
          onChange={(e) => onChange(e.target.value)}
        />
        BUY
      </label>
      <label className="radio-label">
        <input
          type="radio"
          name="side"
          value="SELL"
          checked={value === "SELL"}
          onChange={(e) => onChange(e.target.value)}
        />
        SELL
      </label>
    </div>
  );
}

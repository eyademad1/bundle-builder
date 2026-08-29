import "./QuantityStepper.css";

export default function QuantityStepper({ qty, onChange, size = "card" }) {
  return (
    <div className={`stepper ${size}`}>
      <button
        className="stepper-btn minus"
        onClick={() => onChange(Math.max(0, qty - 1))}
        aria-label="Decrease quantity"
        type="button"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M1 5h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <span className="stepper-qty">{qty}</span>
      <button
        className="stepper-btn plus"
        onClick={() => onChange(qty + 1)}
        aria-label="Increase quantity"
        type="button"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M5 1v8M1 5h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

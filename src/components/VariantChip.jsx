import "./VariantChip.css";

export default function VariantChip({ variant, selected, onSelect }) {
  return (
    <button
      className={`variant-chip ${selected ? "selected" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(variant.id);
      }}
      type="button"
      aria-pressed={selected}
      aria-label={`Select ${variant.label} variant`}
    >
      {variant.thumb && (
        <img
          className="variant-thumb"
          src={variant.thumb}
          alt=""
          width={28}
          height={28}
        />
      )}
      <span className="variant-label">{variant.label}</span>
    </button>
  );
}

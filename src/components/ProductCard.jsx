import QuantityStepper from "./QuantityStepper";
import VariantChip from "./VariantChip";
import "./ProductCard.css";

export default function ProductCard({
  product,
  selected,
  qty,
  variantId,
  onSelect,
  onVariantChange,
  onQuantityChange,
}) {
  const hasVariants = product.variants && product.variants.length > 0;
  const showStepper = product.category !== "plan" && product.showStepper !== false;
  const cardIndex =
    product.id === "cam-v4" || product.id === "cam-pan-v3" ? 0 : 1;

  return (
    <div
      className={`product-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(product.id);
        }
      }}
      aria-label={`${product.name}${selected ? " (selected)" : ""}`}
    >
      <div className="card-image-wrap">
        {product.badge && (
          <span className="save-badge">{product.badge}</span>
        )}
        {product.image && (
          <img
            className="card-image"
            src={product.image}
            alt={product.name}
            width={product.id === "cam-floodlight" ? 100 : 101}
            height={
              product.id === "cam-floodlight"
                ? 151
                : product.id === "doorbell" || product.id === "battery-cam-pro"
                ? 101
                : 137
            }
          />
        )}
      </div>

      <div className={`card-content ${cardIndex === 0 ? "gap-10" : ""}`}>
        <div className="card-text">
          <h3 className="card-title">{product.name}</h3>
          <p className="card-description">
            {product.description.includes("Learn More") ? (
              <>
                {product.description.replace(" Learn More", "")}{" "}
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Learn More
                </a>
              </>
            ) : (
              product.description
            )}
          </p>
        </div>

        {hasVariants && (
          <div className="card-variants" onClick={(e) => e.stopPropagation()}>
            {product.variants.map((v) => (
              <VariantChip
                key={v.id}
                variant={v}
                selected={variantId === v.id}
                onSelect={(vid) => {
                  onVariantChange(product.id, vid);
                }}
              />
            ))}
          </div>
        )}

        <div className="card-bottom">
          {showStepper ? (
            <div
              className="card-stepper"
              onClick={(e) => e.stopPropagation()}
            >
              <QuantityStepper
                qty={qty}
                onChange={(newQty) => {
                  onQuantityChange(product.id, variantId, newQty);
                }}
              />
            </div>
          ) : <div />}
          <div className="card-pricing">
            {product.compareAt && (
              <span className="price-compare">
                {product.compareAtLabel || `$${product.compareAt.toFixed(2)}`}
              </span>
            )}
            <span className="price-current">
              {product.priceLabel || `$${product.price.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

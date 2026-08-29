import { PRODUCTS } from "../data/products";
import "./ReviewPanel.css";

export default function ReviewPanel({
  items,
  totals,
  onQuantityChange,
  onCheckout,
  onSave,
  mobile,
}) {
  const groups = {};
  for (const item of items) {
    const group = item.group || "other";
    if (!groups[group]) groups[group] = [];
    groups[group].push(item);
  }

  const groupOrder = ["cameras", "sensors", "accessories", "plan", "shipping"];
  const groupLabels = {
    cameras: "Cameras",
    sensors: "Sensors",
    accessories: "accessories",
    plan: mobile ? "Home monitoring plan" : "plan",
    shipping: null,
  };

  return (
    <aside className="review-panel">
      <span className="review-eyebrow">Review</span>

      <div className="review-content">
        <div className="review-body">
          <div className="review-items">
            <div className="review-header">
              <h2 className="review-heading">Your security system</h2>
              <p className="review-subtitle">
                Review your personalized protection system designed to keep
                what matters most safe.
              </p>
            </div>

            {groupOrder.map((groupKey) => {
              const groupItems = groups[groupKey];
              if (!groupItems || groupItems.length === 0) return null;
              const label = groupLabels[groupKey];

              return (
                <div key={groupKey} className="review-group">
                  {label && <span className="group-label">{label}</span>}
                  <div className="group-items">
                    {groupItems.map((item) => (
                      <ReviewRow
                        key={item.id}
                        item={item}
                        onQuantityChange={onQuantityChange}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="review-payment">
            {/* Desktop + Mobile: badge left, pill+price stacked right */}
            <div className="badge-price-row">
              <img
                className="satisfaction-badge"
                src="/assets/satisfaction-badge.png"
                alt="100% Satisfaction Guaranteed"
                width={78}
                height={78}
              />
              <div className="price-stack">
                <div className="financing-pill">
                  as low as $19.19/mo
                </div>
                <div className="totals-row">
                  <span className="total-compare">
                    ${totals.compareTotal.toFixed(2)}
                  </span>
                  <span className="total-current">
                    ${totals.currentTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Tablet only: returns row then pill+price row */}
            <div className="tablet-payment-block">
              <div className="returns-row">
                <img
                  className="satisfaction-badge"
                  src="/assets/satisfaction-badge.png"
                  alt="100% Satisfaction Guaranteed"
                  width={78}
                  height={78}
                />
                <div className="returns-copy">
                  <h3 className="returns-heading">
                    30-day hassle-free returns
                  </h3>
                  <p className="returns-text">
                    If you&apos;re not totally in love with the product, we
                    will refund you 100%.
                  </p>
                </div>
              </div>
              <div className="pill-price-row">
                <div className="financing-pill">
                  as low as $19.19/mo
                </div>
                <div className="totals-row">
                  <span className="total-compare">
                    ${totals.compareTotal.toFixed(2)}
                  </span>
                  <span className="total-current">
                    ${totals.currentTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {totals.savings > 0 && (
              <p className="congrats-text">
                Congrats! You&apos;re saving ${totals.savings.toFixed(2)} on
                your security bundle!
              </p>
            )}
            <button
              className="checkout-btn"
              onClick={onCheckout}
              type="button"
            >
              Checkout
            </button>
            <button
              className="save-later-btn"
              onClick={onSave}
              type="button"
            >
              Save my system for later
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

function getThumbSrc(item) {
  if (item.thumb) return item.thumb;
  const product = PRODUCTS[item.productId];
  if (product && product.image) return product.image;
  return null;
}

function ReviewRow({ item, onQuantityChange }) {
  const thumbSrc = getThumbSrc(item);
  const showStepper =
    item.showStepper !== false &&
    onQuantityChange &&
    item.group !== "shipping" &&
    item.group !== "plan";
  const showQuantity = item.showQuantity !== false;

  const rowLeftClass = [
    "review-row-left",
    item.icon === "plan" && "plan-row",
    item.icon === "shipping" && "shipping-row",
  ]
    .filter(Boolean)
    .join(" ");

  const nameClass = [
    "review-name",
    item.icon === "plan" && "plan-name",
  ]
    .filter(Boolean)
    .join(" ");

  const nameContent = item.icon === "plan" ? (
    <>
      Cam <span className="plan-unlimited">Unlimited</span>
    </>
  ) : (
    item.name
  );

  return (
    <div className="review-row">
      <div className={rowLeftClass}>
        {thumbSrc && (
          <img
            className="review-thumb"
            src={thumbSrc}
            alt=""
            width={41}
            height={41}
          />
        )}
        {!thumbSrc && item.icon === "plan" && (
          <img
            className="review-icon plan-icon"
            src="/assets/icons/plan-icon.svg"
            alt=""
          />
        )}
        {!thumbSrc && item.icon === "shipping" && (
          <img
            className="review-icon shipping-icon"
            src="/assets/icons/shipping-icon.svg"
            alt=""
            width={41}
            height={41}
          />
        )}
        <span className={nameClass}>{nameContent}</span>
      </div>
      <div className="review-row-right">
        <div className="review-stepper-wrap">
          {showStepper ? (
            <div className="review-stepper-active">
              <button
                className="review-stepper-btn-active"
                onClick={() =>
                  onQuantityChange(
                    item.productId,
                    item.variantId,
                    Math.max(0, item.qty - 1)
                  )
                }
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
              <span className="review-qty">{item.qty}</span>
              <button
                className="review-stepper-btn-active"
                onClick={() =>
                  onQuantityChange(item.productId, item.variantId, item.qty + 1)
                }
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
          ) : showQuantity ? (
            <div className="review-stepper">
              <span className="review-qty">{item.qty}</span>
            </div>
          ) : null}
        </div>
        <div className="review-pricing">
          {item.compareAt != null && (
            <span className="review-price-compare">
              {item.isMonthly
                ? `$${item.compareAt.toFixed(2)}/mo`
                : `$${(item.compareAt * item.qty).toFixed(2)}`}
            </span>
          )}
          <span className={`review-price-current ${item.isFree ? "free" : ""}`}>
            {item.isFree
              ? "FREE"
              : item.isMonthly
              ? item.priceLabel
              : `$${(item.price * item.qty).toFixed(2)}`}
          </span>
        </div>
      </div>
    </div>
  );
}

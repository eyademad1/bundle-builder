import { useEffect, useState } from "react";
import { useBundleState } from "../hooks/useBundleState";
import {
  PRODUCTS,
  STEP_CONFIG,
  CAMERAS_ORDER,
  SENSORS_ORDER,
  PROTECTION_ORDER,
  PLAN_ORDER,
} from "../data/products";
import StepPanel from "./StepPanel";
import ProductCard from "./ProductCard";
import ReviewPanel from "./ReviewPanel";
import "./BundleBuilder.css";

const DEFAULT_VARIANT = "__default__";

function useTablet() {
  const [isTablet, setIsTablet] = useState(
    () => window.matchMedia("(min-width: 769px) and (max-width: 1199px)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia(
      "(min-width: 769px) and (max-width: 1199px)"
    );
    const onChange = (e) => setIsTablet(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isTablet;
}

function useMobile() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  );

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

export default function BundleBuilder() {
  const isTablet = useTablet();
  const isMobile = useMobile();
  const {
    state,
    toggleStep,
    selectProduct,
    setActiveVariant,
    setVariantQuantity,
    nextStep,
    reviewItems,
    totals,
    getStepCount,
    hasAnyQty,
  } = useBundleState();

  const handleCheckout = () => {
    alert(
      `Order total: $${totals.currentTotal.toFixed(2)}\nThank you for your purchase!`
    );
  };

  const handleSave = () => {
    alert("Your system has been saved! You can return to this page later.");
  };

  const renderStepProducts = (productIds) =>
    productIds.map((id) => {
      const product = PRODUCTS[id];
      const activeVariant =
        state.activeVariants[id] ||
        product.initialVariant ||
        DEFAULT_VARIANT;
      const vq = state.variantQuantities[id] || {};
      const qty = vq[activeVariant] || 0;
      const selected = hasAnyQty(id);

      return (
        <ProductCard
          key={id}
          product={product}
          selected={selected}
          qty={qty}
          variantId={activeVariant}
          onSelect={selectProduct}
          onVariantChange={setActiveVariant}
          onQuantityChange={setVariantQuantity}
        />
      );
    });

  return (
    <div className="bundle-builder">
      <div className="steps-column">
        <h1 className="page-title">Let&apos;s get started!</h1>

        {STEP_CONFIG.map((step, i) => (
          <StepPanel
            key={step.id}
            step={step}
            isOpen={state.openStep === i}
            selectionCount={getStepCount(step.id)}
            onToggle={() => toggleStep(i)}
            onNext={i < 3 ? nextStep : null}
            nextLabelOverride={
              isTablet && step.id === "cameras"
                ? "Choose your sensors"
                : null
            }
          >
            {state.openStep === i && (
              <div className="cards-grid">
                {step.id === "cameras" && renderStepProducts(CAMERAS_ORDER)}
                {step.id === "plan" && renderStepProducts(PLAN_ORDER)}
                {step.id === "sensors" && renderStepProducts(SENSORS_ORDER)}
                {step.id === "protection" &&
                  renderStepProducts(PROTECTION_ORDER)}
              </div>
            )}
          </StepPanel>
        ))}
      </div>

      <ReviewPanel
        items={reviewItems}
        totals={totals}
        onQuantityChange={setVariantQuantity}
        onCheckout={handleCheckout}
        onSave={handleSave}
        mobile={isMobile}
      />
    </div>
  );
}

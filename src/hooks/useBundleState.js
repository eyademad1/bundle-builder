import { useReducer, useCallback, useEffect } from "react";
import {
  PRODUCTS,
  CAMERAS_ORDER,
  SENSORS_ORDER,
  PROTECTION_ORDER,
  PLAN_ORDER,
} from "../data/products";

const STORAGE_KEY = "bundle-builder-state";
const DEFAULT_VARIANT = "__default__";

function initVariantQuantities() {
  const allIds = [
    ...CAMERAS_ORDER,
    ...SENSORS_ORDER,
    ...PROTECTION_ORDER,
    ...PLAN_ORDER,
  ];
  const result = {};
  for (const id of allIds) {
    const p = PRODUCTS[id];
    if (p.variants && p.variants.length > 0) {
      const vq = {};
      for (const v of p.variants) {
        vq[v.id] = v.id === p.initialVariant ? p.initialQty : 0;
      }
      result[id] = vq;
    } else {
      result[id] = { [DEFAULT_VARIANT]: p.initialQty };
    }
  }
  return result;
}

function initActiveVariants() {
  const allIds = [
    ...CAMERAS_ORDER,
    ...SENSORS_ORDER,
    ...PROTECTION_ORDER,
    ...PLAN_ORDER,
  ];
  const result = {};
  for (const id of allIds) {
    const p = PRODUCTS[id];
    if (p.variants && p.variants.length > 0) {
      result[id] = p.initialVariant;
    } else {
      result[id] = DEFAULT_VARIANT;
    }
  }
  return result;
}

function getInitialState() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // storage access failures must never crash the application
  }
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (
        parsed &&
        parsed.variantQuantities &&
        parsed.activeVariants &&
        typeof parsed.openStep === "number"
      ) {
        return parsed;
      }
    } catch {
      // ignore
    }
  }

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  return {
    variantQuantities: initVariantQuantities(),
    activeVariants: initActiveVariants(),
    // On mobile the Figma shows all steps collapsed on initial load;
    // desktop/tablet keep step 1 expanded.
    openStep: isMobile ? -1 : 0,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_STEP": {
      return {
        ...state,
        openStep: state.openStep === action.index ? -1 : action.index,
      };
    }

    case "SELECT_PRODUCT": {
      const { id } = action;
      const vq = state.variantQuantities[id] || {};
      const hasQty = Object.values(vq).some((qty) => qty > 0);

      if (hasQty) {
        const newVq = {};
        for (const vid of Object.keys(vq)) {
          newVq[vid] = 0;
        }
        return {
          ...state,
          variantQuantities: { ...state.variantQuantities, [id]: newVq },
        };
      } else {
        const activeVid = state.activeVariants[id] || DEFAULT_VARIANT;
        return {
          ...state,
          variantQuantities: {
            ...state.variantQuantities,
            [id]: { ...vq, [activeVid]: 1 },
          },
        };
      }
    }

    case "SET_ACTIVE_VARIANT": {
      const { id, variantId } = action;
      return {
        ...state,
        activeVariants: { ...state.activeVariants, [id]: variantId },
      };
    }

    case "SET_VARIANT_QUANTITY": {
      const { id, variantId, qty } = action;
      const newQty = Math.max(0, qty);
      const vq = state.variantQuantities[id] || {};
      return {
        ...state,
        variantQuantities: {
          ...state.variantQuantities,
          [id]: { ...vq, [variantId]: newQty },
        },
      };
    }

    case "NEXT_STEP": {
      return {
        ...state,
        openStep: Math.min(state.openStep + 1, 3),
      };
    }

    case "RESET": {
      return getInitialState();
    }

    default:
      return state;
  }
}

function hasAnyQty(state, productId) {
  const vq = state.variantQuantities[productId] || {};
  return Object.values(vq).some((qty) => qty > 0);
}

function countVariantLines(state, productIds) {
  let count = 0;
  for (const id of productIds) {
    const vq = state.variantQuantities[id] || {};
    for (const qty of Object.values(vq)) {
      if (qty > 0) count++;
    }
  }
  return count;
}

function buildReviewItems(state) {
  const items = [];

  function addGroupItems(groupKey, productIds, groupMeta) {
    for (const id of productIds) {
      const product = PRODUCTS[id];
      const vq = state.variantQuantities[id] || {};

      for (const [variantId, qty] of Object.entries(vq)) {
        if (qty > 0) {
          const isDefault = variantId === DEFAULT_VARIANT;
          let variantName = "";
          if (!isDefault && product.variants) {
            const v = product.variants.find((v) => v.id === variantId);
            variantName = v ? v.label : "";
          }

          const item = {
            id: `${id}:${variantId}`,
            productId: id,
            variantId,
            name:
              product.name + (variantName ? ` (${variantName})` : ""),
            thumb: product.thumb || (product.icon ? null : product.image),
            qty,
            group: groupKey,
          };

          if (groupMeta === "camera") {
            item.price = product.reviewPrice ?? product.price;
            item.compareAt = product.reviewCompareAt ?? product.compareAt;
            item.isMonthly = false;
          } else if (groupMeta === "sensor") {
            item.price = product.reviewPrice ?? product.price;
            item.compareAt = product.reviewCompareAt ?? product.compareAt;
            item.isMonthly = false;
            item.isFree = product.isFree;
          } else if (groupMeta === "accessory") {
            item.price = product.reviewPrice ?? product.price;
            item.compareAt = product.reviewCompareAt ?? product.compareAt;
            item.isMonthly = false;
          } else if (groupMeta === "plan") {
            item.price = product.reviewPrice ?? product.price;
            item.priceLabel =
              product.reviewPriceLabel ?? product.priceLabel;
            item.compareAt =
              product.reviewCompareAt ?? product.compareAt;
            item.compareAtLabel =
              product.reviewCompareAtLabel ?? product.compareAtLabel;
            item.isMonthly = true;
            item.icon = product.icon;
            item.showQuantity = false;
            item.showStepper = false;
          }

          items.push(item);
        }
      }
    }
  }

  addGroupItems("cameras", CAMERAS_ORDER, "camera");
  addGroupItems("sensors", SENSORS_ORDER, "sensor");
  addGroupItems("accessories", PROTECTION_ORDER, "accessory");
  addGroupItems("plan", PLAN_ORDER, "plan");

  items.push({
    id: "shipping:default",
    productId: "shipping",
    variantId: "default",
    name: "Fast Shipping",
    thumb: null,
    icon: "shipping",
    qty: 1,
    price: 0,
    compareAt: 5.99,
    isMonthly: false,
    isFree: true,
    group: "shipping",
    showQuantity: false,
    showStepper: false,
  });

  return items;
}

function computeTotals(reviewItems) {
  let currentTotal = 0;
  let compareTotal = 0;

  for (const item of reviewItems) {
    if (item.productId === "shipping") {
      continue;
    }
    if (item.isMonthly) {
      currentTotal += item.price;
      compareTotal += item.compareAt || 0;
    } else {
      currentTotal += item.price * item.qty;
      if (item.compareAt) {
        compareTotal += item.compareAt * item.qty;
      } else {
        compareTotal += item.price * item.qty;
      }
    }
  }

  const savings = compareTotal - currentTotal;
  return {
    currentTotal,
    compareTotal,
    savings: Math.round(savings * 100) / 100,
    monthlyEstimate: Math.round((currentTotal / 12) * 100) / 100,
  };
}

function getStepSelectionCount(state, stepId) {
  if (stepId === "cameras") {
    return countVariantLines(state, CAMERAS_ORDER);
  } else if (stepId === "plan") {
    return countVariantLines(state, PLAN_ORDER);
  } else if (stepId === "sensors") {
    return countVariantLines(state, SENSORS_ORDER);
  } else if (stepId === "protection") {
    return countVariantLines(state, PROTECTION_ORDER);
  }
  return 0;
}

export function useBundleState() {
  const [state, dispatch] = useReducer(reducer, null, getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage failures must never crash the application
    }
  }, [state]);

  const toggleStep = useCallback(
    (index) => dispatch({ type: "TOGGLE_STEP", index }),
    []
  );

  const selectProduct = useCallback(
    (id) => dispatch({ type: "SELECT_PRODUCT", id }),
    []
  );

  const setActiveVariant = useCallback(
    (id, variantId) =>
      dispatch({ type: "SET_ACTIVE_VARIANT", id, variantId }),
    []
  );

  const setVariantQuantity = useCallback(
    (id, variantId, qty) =>
      dispatch({ type: "SET_VARIANT_QUANTITY", id, variantId, qty }),
    []
  );

  const nextStep = useCallback(
    () => dispatch({ type: "NEXT_STEP" }),
    []
  );

  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  const reviewItems = buildReviewItems(state);
  const totals = computeTotals(reviewItems);

  const getStepCount = useCallback(
    (stepId) => getStepSelectionCount(state, stepId),
    [state]
  );

  return {
    state,
    toggleStep,
    selectProduct,
    setActiveVariant,
    setVariantQuantity,
    nextStep,
    reset,
    reviewItems,
    totals,
    getStepCount,
    hasAnyQty: useCallback(
      (productId) => hasAnyQty(state, productId),
      [state]
    ),
  };
}

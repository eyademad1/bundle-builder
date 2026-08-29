import "./StepPanel.css";

export default function StepPanel({
  step,
  isOpen,
  selectionCount,
  onToggle,
  onNext,
  nextLabelOverride,
  children,
}) {
  return (
    <div className={`step-panel ${isOpen ? "open" : "collapsed"}`}>
      <span className="step-eyebrow">
        STEP {step.stepNumber} OF 4
      </span>
      {isOpen ? (
        <div className="step-content">
          <div className="step-header">
            <div className="step-header-left">
              <img
                className="step-icon"
                src={step.icon}
                alt=""
                width={26}
                height={26}
              />
              <h2 className="step-title">{step.title}</h2>
            </div>
            <div className="step-header-right">
              {selectionCount > 0 && (
                <span className="step-count">{selectionCount} selected</span>
              )}
              <button
                className="carrot-btn"
                onClick={onToggle}
                aria-label={`Collapse ${step.title}`}
                type="button"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path
                    d="M2 8L6 4L10 8"
                    stroke="#4e2fd2"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="step-inner">{children}</div>

          {onNext && (
            <div className="step-action">
              <button
                className="next-btn"
                onClick={onNext}
                type="button"
              >
                Next: {nextLabelOverride || step.nextLabel}
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          className="step-collapsed-header"
          onClick={onToggle}
          type="button"
          aria-label={`Expand ${step.title}`}
        >
          <div className="step-collapsed-left">
            <img
              className="step-icon"
              src={step.icon}
              alt=""
              width={26}
              height={26}
            />
            <h2 className="step-title">{step.title}</h2>
          </div>
          <div className="step-collapsed-right">
            {selectionCount > 0 && (
              <span className="step-count">{selectionCount} selected</span>
            )}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M2 4L6 8L10 4"
                stroke="#4e2fd2"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>
      )}
    </div>
  );
}

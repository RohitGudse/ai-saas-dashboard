
import React, { useState } from "react";

const PlanCard = ({ plan = {} }) => {
  const {
    name = "Basic Plan",
    price = 0,
    duration = "month",
    description = "Choose a plan that works best for you.",
    features = [],
    popular = false,
    buttonText = "Get Started",
  } = plan;

  const [isSelected, setIsSelected] = useState(false);

  // Format plan price using Indian currency format
  const formatPrice = (amount) => {
    const numericPrice = Number(amount);

    if (Number.isNaN(numericPrice)) {
      return "0";
    }

    return numericPrice.toLocaleString("en-IN");
  };

  // Handle plan selection
  const handlePlanSelection = () => {
    setIsSelected(true);

    alert(`Congratulations! You selected the ${name} plan.`);
  };

  // Reset selected state
  const handleResetSelection = () => {
    setIsSelected(false);
  };

  // Render individual plan features
  const renderFeatures = () => {
    if (!features.length) {
      return (
        <li className="text-gray-500">
          No features available
        </li>
      );
    }

    return features.map((feature, index) => (
      <li
        key={`${name}-feature-${index}`}
        className="flex items-center gap-2 py-2"
      >
        <span className="text-green-600 font-bold">
          ✓
        </span>

        <span>{feature}</span>
      </li>
    ));
  };

  return (
    <div
      className={`plan-card relative rounded-xl border p-6 shadow-md
        transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
        ${popular ? "border-blue-500" : "border-gray-200"}
        ${isSelected ? "bg-blue-50" : "bg-white"}`}
    >
      {/* Popular Plan Badge */}
      {popular && (
        <div className="absolute -top-3 right-5 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      )}

      {/* Plan Header */}
      <div className="plan-card-header mb-5">
        <h3 className="text-xl font-bold text-gray-800">
          {name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>
      </div>

      {/* Plan Pricing */}
      <div className="plan-pricing mb-6">
        <div className="flex items-baseline">
          <span className="text-3xl font-bold text-gray-900">
            ₹{formatPrice(price)}
          </span>

          <small className="ml-2 text-sm text-gray-500">
            / {duration}
          </small>
        </div>
      </div>

      {/* Plan Features */}
      <div className="plan-features mb-6">
        <h4 className="mb-3 font-semibold text-gray-700">
          What's Included
        </h4>

        <ul className="text-sm text-gray-600">
          {renderFeatures()}
        </ul>
      </div>

      {/* Plan Action Button */}
      <div className="plan-card-actions">
        <button
          type="button"
          onClick={handlePlanSelection}
          disabled={isSelected}
          className={`w-full rounded-lg px-5 py-3 font-semibold
            transition-colors duration-300
            ${
              isSelected
                ? "cursor-not-allowed bg-green-600 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
        >
          {isSelected ? "Selected ✓" : buttonText}
          {!isSelected && <span className="ml-2">→</span>}
        </button>

        {isSelected && (
          <button
            type="button"
            onClick={handleResetSelection}
            className="mt-3 w-full text-sm font-medium text-blue-600 hover:underline"
          >
            Choose Another Plan
          </button>
        )}
      </div>
    </div>
  );
};

export default PlanCard;

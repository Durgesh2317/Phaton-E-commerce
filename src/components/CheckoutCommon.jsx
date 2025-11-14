import React from "react";
import { Link } from "react-router-dom";
import { productData, recommendations } from "./checkoutData"; // ✅ imported data

export const ProgressSteps = ({ currentStep }) => {
  const steps = ["Cart", "Information", "Payment", "Confirmation"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-8">
      <div className="flex items-center justify-between flex-wrap">
        {steps.map((step, i) => {
          let circleClasses = "";
          let textClasses = "";

          if (i < currentStep) {
            circleClasses = "bg-gray-800 text-white";
            textClasses = "text-gray-900 font-medium";
          } else if (i === currentStep) {
            if (i === 3) {
              circleClasses = "bg-green-600 text-white";
              textClasses = "text-green-600 font-medium";
            } else {
              circleClasses = "bg-gray-800 text-white";
              textClasses = "text-gray-900 font-medium";
            }
          } else {
            circleClasses = "bg-gray-300 text-gray-600";
            textClasses = "text-gray-600";
          }

          return (
            <div key={i} className="flex items-center space-x-2 w-full sm:w-auto mb-2 sm:mb-0">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm ${circleClasses}`}
              >
                {i === 0 ? "🛒" : i === 1 ? "📧" : i === 2 ? "💳" : "✓"}
              </div>
              <span className={textClasses}>{step}</span>
              {i < 3 && <div className="hidden sm:block flex-1 h-px bg-gray-300 mx-2"></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const OrderSummary = ({ showButton = false, buttonText = "", buttonLink = "" }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-400">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
      <div className="flex items-center space-x-3 mb-4">
        <img
          src={productData.image}
          alt={productData.name}
          className="w-12 h-12 object-cover rounded"
        />
        <div className="flex-1">
          <p className="font-medium text-gray-900 text-sm">{productData.name}</p>
          <p className="text-xs text-gray-600">Format: {productData.format}</p>
          <p className="text-xs text-gray-600">File Size: {productData.fileSize}</p>
        </div>
        <p className="font-semibold text-gray-900">{productData.price}</p>
      </div>
      <hr className="my-4" />
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-gray-900">{productData.subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="text-gray-900">{productData.tax}</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between text-base font-semibold">
          <span className="text-gray-900">Total</span>
          <span className="text-gray-900">{productData.total}</span>
        </div>
      </div>
      {showButton && buttonLink && (
        <Link
          to={buttonLink}
          className="block w-full text-center bg-gray-800 text-white py-3 mt-4 rounded-md hover:bg-gray-700 transition"
        >
          {buttonText}
        </Link>
      )}
    </div>
  );
};

export const RecommendationSection = ({ currentSlide, itemsPerSlide = 9 }) => {
  const getCurrentItems = () => {
    const start = currentSlide * itemsPerSlide;
    return recommendations.slice(start, start + itemsPerSlide);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-24">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Recommendation</h2>
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {getCurrentItems().map((item) => (
            <div
              key={item.id}
              className="min-w-[220px] sm:min-w-[250px] md:min-w-[280px] lg:min-w-[300px] bg-white rounded-lg shadow-sm overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-40 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-gray-800 text-white px-2 py-1 rounded text-sm">
                  {item.price}
                </div>
              </div>
              <div className="p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3 h-24">{item.name}</h4>
                <button className="w-full cursor-pointer bg-gray-800 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors">
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from "react";

const LabTestCard = ({ test }) => {
  const discountedPrice = Math.round(test.actual - (test.actual * test.discount) / 100);

  return (
    <div className="w-full p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
      <h1 className="text-lg font-bold text-gray-800 mb-1">{test.name}</h1>
      <p className="underline text-gray-500 text-sm">Including {test.tests} Tests</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-2xl text-blue-600 font-extrabold">NPR {discountedPrice}</span>
          <span className="ml-2 text-sm text-gray-400 line-through font-semibold">NPR {test.actual}</span>
          <span className="ml-3 text-sm text-red-500 font-semibold">{test.discount}% OFF</span>
        </div>
        <button className="px-6 py-2 bg-blue-500 text-sm rounded-md text-white font-bold hover:bg-blue-600 transition">
          Book Now
        </button>
      </div>

      <div className="w-full flex justify-between mt-3 pt-2 border-t border-gray-200 text-sm text-gray-600">
        <p>🩸 Fasting Not Required</p>
        <p>⏱ Report in 15 Hrs</p>
      </div>
    </div>
  );
};

export default LabTestCard;

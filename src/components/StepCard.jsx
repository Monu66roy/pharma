import React from "react";

const StepCard = ({ step, image, title, description }) => {
  return (
    <div className="relative w-64 h-[55vh] rounded-lg overflow-hidden shadow-xl border border-gray-200 group">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute top-0 left-0 bg-white rounded-br-full px-15 py-2 font-semibold uppercase text-sm tracking-wide z-10">
        Step {step}
      </span>
      <div className="absolute inset-0 bg-blue-200 opacity-60 flex flex-col justify-center items-start p-6 text-black">
        <h2 className="text-xl font-bold mb-1">{title}</h2>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
};

export default StepCard;

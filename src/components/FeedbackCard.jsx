// FeedbackCard.jsx
import React from "react";

const FeedbackCard = ({ name, username, image, rating, message }) => {
  return (
    <div className="feedbackcard rounded-2xl p-6 shadow-xl w-[380px] min-h-[220px] flex flex-col gap-4 items-start hover:shadow-2xl transition-all duration-300">
      <div className="profile flex-shrink-0 w-[70px] h-[70px] rounded-full overflow-hidden shadow-lg border-[1px] border-blue-100">
        <img 
          className="w-full h-full object-cover" 
          src={image} 
          alt={`${name}'s profile`} 
        />
      </div>
      <div className="flex flex-col">
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
          <p className="text-sm text-gray-500">@{username}</p>
        </div>
        <div className="flex items-center gap-1 mt-2 text-yellow-400 text-lg">
          {[...Array(5)].map((_, i) => (
            <i 
              key={i}
              className={i < rating ? "ri-star-fill" : "ri-star-line text-gray-300"} 
            ></i>
          ))}
        </div>
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
          "{message}"
        </p>
      </div>
    </div>
  );
};

export default FeedbackCard;

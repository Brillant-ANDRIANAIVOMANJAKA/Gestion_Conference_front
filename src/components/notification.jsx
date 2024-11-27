import React from "react";
import { FaClock } from "react-icons/fa";

const Notification = ({ time, duration, message }) => {
  return (
    <div
      style={{ width: "25vw", height: "100px", marginBottom: "10px" }}
      className="max-w-md mx-auto bg-white-custom text-white rounded-xl shadow-lg p-5 flex space-x-4 items-center dark:bg-dark-card "
    >
      <div className="flex-grow">
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-gray-custom dark:text-white">{time}</span>
          <div className="flex items-center space-x-1">
            <FaClock className="text-blue-custom" />
            <span className="text-sm text-blue-custom ">{duration}</span>
          </div>
        </div>
        <h3
          style={{ fontSize: "14px" }}
          className="text-gray-custom font-semibold mb-2 dark:text-white"
        >
          {message}
        </h3>
        <div className="flex space-x-3">
          <button className="bg-transparent border border-blue-custom text-blue-custom rounded-full px-3 py-1 mb-2 text-xs">
            Plus tard
          </button>
          <button className="bg-blue-custom text-white rounded-full px-3 py-1 text-xs mb-2">
            Détails
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notification;

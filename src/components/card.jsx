import React from "react";

const Card = ({ icon, count, label }) => {
  return (
    <div
      style={{ marginRight: "-1px", marginTop: "0px" }}
      className="flex items-center justify-center bg-white-custom shadow rounded-xl p-2 space-x-4 dark:bg-dark-card "
    >
      <div className="dark:text-white flex items-center justify-center w-12 h-12 bg-vert-matt-custom rounded-full dark:bg-blue-custom-300">
        {icon}
      </div>
      <div>
        <p className="text-xl font-semibold dark:text-white">{count}</p>
        <p className="text-gray-500 dark:text-white">{label}</p>
      </div>
    </div>
  );
};

export default Card;
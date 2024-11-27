import React from "react";

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex justify-between items-center py-4 px-1 border-gray-custom dark:border-dark-text">
      <span className="text-sm font-medium text-gray-custom dark:text-dark-text">
        Page {currentPage} sur {totalPages}
      </span>

      <div className="flex space-x-4 ">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`px-4 py-2 border rounded-lg text-xs font-medium 
            ${currentPage === 1 ? "border-blue-custom text-blue-custom" : "border-gray-custom dark:border-dark-text text-gray-custom dark:text-dark-text hover:bg-gray-100 "} 
            transition`}
        >
          PRECEDENT
        </button>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 border rounded-lg text-xs font-medium 
            ${currentPage === totalPages ? "border-blue-custom text-blue-custom" : "border-gray-custom dark:border-dark-text text-gray-custom dark:text-dark-text hover:bg-gray-100"} 
            transition`}
        >
          SUIVANT
        </button>
      </div>
    </div>
  );
}

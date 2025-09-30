import React from "react";

const EventCardSkeleton = () => {
  return (
    <div className="space-y-6">
      {[...Array(2)].map((_, index) => (
        <div
          key={index}
          className="rounded-lg shadow p-6 bg-white w-[72.2vw] h-[60vh] mb-2 dark:bg-dark-bg dark:text-white "
        >
          <div className="flex items-center space-x-4 mb-4">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-bg-shadow dark:bg-dark-card animate-pulse"></div>
            {/* Nom + Date */}
            <div className="space-y-2">
              <div className="w-32 h-4 bg-bg-shadow dark:bg-dark-card animate-pulse rounded-lg"></div>
              <div className="w-20 h-3 bg-bg-shadow dark:bg-dark-card animate-pulse rounded-lg"></div>
            </div>
          </div>
            <div className="flex">
                 {/* Image */}
                <div  style={{ width: "30vw", height: "40vh", borderRadius: "10px" }} className="w-full bg-bg-shadow dark:bg-dark-card animate-pulse rounded-lg mb-4"></div>

                <div className="flex-1 ml-4">
                {/* Titre */}
                <div className="ml-5 w-3/4 h-5 bg-bg-shadow dark:bg-dark-card animate-pulse mb-5 rounded-lg"></div>

                {/* Description */}
                <div className="mt-5 ml-5 w-2/3 h-3 bg-bg-shadow dark:bg-dark-card animate-pulse mb-3 rounded-lg"></div>
                <div className="mt-5 ml-5 w-2/3 h-3 bg-bg-shadow dark:bg-dark-card animate-pulse mb-3 rounded-lg"></div>
                <div className="mt-5 ml-5 w-2/3 h-3 bg-bg-shadow dark:bg-dark-card animate-pulse mb-3 rounded-lg"></div>
                <div className="mt-5 ml-5 w-2/3 h-3 bg-bg-shadow dark:bg-dark-card animate-pulse mb-4 rounded-lg"></div>

                {/* Bouton */}
                <div className="mt-5 ml-5 flex justify-end mt-[15vh]">
                    <div className="w-24 h-8 bg-bg-shadow dark:bg-dark-card animate-pulse rounded-md"></div>
                </div>
                </div>
            </div>
        </div>
      ))}
    </div>
  );
};

export default EventCardSkeleton;

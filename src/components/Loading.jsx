import React from 'react';

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-custom"></div>
    </div>
  );
};

export default Loading;
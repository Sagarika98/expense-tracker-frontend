import React from 'react';

const Loading = () => {
  return (
    <div className="flex flex-col justify-center items-center p-12">
      <div className="w-16 h-16 border-4 border-gray-200 border-t-primary-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600 font-semibold">Loading...</p>
    </div>
  );
};

export default Loading;

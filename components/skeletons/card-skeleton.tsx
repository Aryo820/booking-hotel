const CardSkeleton = () => {
  return (
    <div className="bg-white shadow-lg rounded-sm animate-pulse">
      <div className="bg-gray-200 rounded-t-sm w-auto h-[260px]"></div>
      <div className="p-8">
        <div className="mb-2">
          <div className="bg-gray-200 rounded w-72 h-5"></div>
        </div>
        <div className="mb-2">
          <div className="bg-gray-200 rounded w-32 h-6"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-gray-200 rounded-full w-5 h-5"></div>
            <span>
              <div className="bg-gray-200 rounded w-12 h-5"></div>
            </span>
          </div>
          <div className="bg-gray-200 rounded-sm w-36 h-12"></div>
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;

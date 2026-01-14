const SkeletonCard = () => {
  return (
    <div className="card bg-base-100 shadow-md">
      <div className="skeleton h-48 w-full rounded-t-lg"></div>

      <div className="card-body space-y-3 bg-gray-400">
        <div className="skeleton h-5 w-3/4"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-1/2"></div>

        <div className="flex justify-between items-center mt-4">
          <div className="skeleton h-6 w-20"></div>
          <div className="skeleton h-10 w-28 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};
export default SkeletonCard;
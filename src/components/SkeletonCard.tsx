const SkeletonCard = () => {
  return (
    <div className="glass-card overflow-hidden aspect-[3/4]">
      {/* Image Skeleton */}
      <div className="h-[60%] skeleton animate-shimmer" />
      
      {/* Content Skeleton */}
      <div className="p-4 h-[40%] flex flex-col justify-between">
        <div className="space-y-3">
          {/* Title */}
          <div className="h-5 skeleton rounded-lg w-3/4" />
          <div className="h-4 skeleton rounded-lg w-1/2" />
          
          {/* Details */}
          <div className="space-y-2">
            <div className="h-3 skeleton rounded-lg w-2/3" />
            <div className="h-3 skeleton rounded-lg w-1/2" />
          </div>
        </div>
        
        {/* Button */}
        <div className="h-10 skeleton rounded-xl w-full mt-3" />
      </div>
    </div>
  );
};

export default SkeletonCard;

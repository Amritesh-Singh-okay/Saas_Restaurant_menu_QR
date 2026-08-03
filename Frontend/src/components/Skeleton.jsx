import React from "react";

export const MenuItemSkeleton = () => {
  return (
    <div className="bg-[#40513B]/40 border-[3px] border-[#2F3D2B] rounded-xl p-6 shadow-[4px_4px_0px_#2F3D2B] flex flex-col justify-between min-h-48">
      <div>
        <div className="flex justify-between items-start mb-4 gap-4">
          <div className="flex flex-col gap-3 flex-1">
            {/* Category tag skeleton */}
            <div className="h-5 w-20 rounded bg-[#E5D9B6]/20 animate-shimmer" />
            {/* Title skeleton */}
            <div className="h-8 w-3/4 rounded-lg bg-[#E5D9B6]/20 animate-shimmer mt-1" />
          </div>
          {/* Price skeleton */}
          <div className="h-8 w-16 rounded-lg bg-[#E67E22]/30 animate-shimmer" />
        </div>

        {/* Stock status skeleton */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-3 h-3 rounded-full bg-[#E5D9B6]/30 animate-shimmer" />
          <div className="h-4 w-24 rounded bg-[#E5D9B6]/20 animate-shimmer" />
        </div>
      </div>

      {/* Footer buttons skeleton */}
      <div className="flex items-center gap-4 pt-4 border-t-[3px] border-[#2F3D2B]/20">
        <div className="h-6 w-16 rounded bg-[#E5D9B6]/20 animate-shimmer" />
        <div className="h-6 w-20 rounded bg-[#E5D9B6]/20 animate-shimmer" />
      </div>
    </div>
  );
};

export const OrderCardSkeleton = () => {
  return (
    <div className="bg-[#40513B]/40 border-[3px] border-[#2F3D2B] rounded-xl p-6 shadow-[6px_6px_0px_#2F3D2B] flex flex-col justify-between min-h-56">
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4 gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-5 w-24 rounded bg-[#E5D9B6]/20 animate-shimmer" />
            <div className="h-7 w-32 rounded bg-[#E5D9B6]/20 animate-shimmer mt-2" />
          </div>
          <div className="h-8 w-16 rounded-xl bg-[#E67E22]/30 animate-shimmer" />
        </div>

        <div className="flex flex-col gap-2 my-4">
          <div className="h-4 w-full rounded bg-[#E5D9B6]/20 animate-shimmer" />
          <div className="h-4 w-4/5 rounded bg-[#E5D9B6]/20 animate-shimmer" />
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t-[3px] border-[#2F3D2B]/20">
        <div className="h-10 flex-1 rounded-xl bg-[#E5D9B6]/20 animate-shimmer" />
        <div className="h-10 flex-1 rounded-xl bg-[#E5D9B6]/20 animate-shimmer" />
      </div>
    </div>
  );
};

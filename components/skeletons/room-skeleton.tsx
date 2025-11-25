import CardSkeleton from "@/components/skeletons/card-skeleton";

const RoomSkeleton = () => {
  return (
    <div className="mx-auto px-4 py-6 pb-20 max-w-screen-xl">
      <div className="gap-7 grid md:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
};

export default RoomSkeleton;

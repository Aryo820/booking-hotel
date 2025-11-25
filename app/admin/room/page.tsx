import Link from "next/link";
import RoomTable from "@/components/admin/room/room-table";
import { Suspense } from "react";
const RoomPage = () => {
  return (
    <div className="mx-auto mt-10 px-4 py-16 max-w-screen-xl">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-gray-800 text-4xl">Room List</h1>
        <Link href="/admin/room/create" className="bg-orange-400 hover:bg-orange-500 px-6 py-2.5 font-bold text-white">
          Create New
        </Link>
      </div>
      <Suspense fallback={<p>Loading...</p>}>
        <RoomTable />
      </Suspense>
    </div>
  );
};

export default RoomPage;

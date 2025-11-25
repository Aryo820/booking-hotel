import { getRooms } from "@/lib/data";
import Image from "next/image";
import { formatDate, formatCurrency } from "@/lib/utils";
import { DeleteButton, EditButton } from "@/components/admin/room/button";

const RoomTable = async () => {
  const rooms = await getRooms();
  if (!rooms?.length) return <p>No Room Found</p>;

  return (
    <div className="bg-white shadow-sm mt-5 p-4">
      <table className="divide-y divide-gray-200 w-full">
        <thead>
          <tr>
            <th className="px-6 py-3 w-32 font-bold text-gray-700 text-sm text-left uppercase">Image</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Room Name</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Price</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Created At</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm uppercase">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rooms.map((room) => (
            <tr key={room.id} className="hover:bg-gray-100">
              <td className="px-6 py-4">
                <div className="relative w-32 h-20">
                  <Image src={room.image} fill sizes="20vw" alt="room image" className="object-cover" />
                </div>
              </td>
              <td className="px-6 py-4">{room.name}</td>
              <td className="px-6 py-4">{formatCurrency(room.price ?? 0)}</td>
              <td className="px-6 py-4">{formatDate(room.createdAt.toString())}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-center items-center gap-1">
                  <EditButton id={room.id} />
                  <DeleteButton id={room.id} image={room.image} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RoomTable;

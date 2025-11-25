import { getResrvations } from "@/lib/data";
import Image from "next/image";
import { formatDate, formatCurrency } from "@/lib/utils";
import { DeleteButton, EditButton } from "@/components/admin/room/button";

const ReservationList = async () => {
  const reservation = await getResrvations();
  if (!reservation) return <p>No Reservation Found</p>;

  return (
    <div className="bg-white shadow-sm mt-5 p-4">
      <table className="divide-y divide-gray-200 w-full">
        <thead>
          <tr>
            <th className="px-6 py-3 w-32 font-bold text-gray-700 text-sm text-left uppercase">Image</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Name</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Arrival</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Departure</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Room Name</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Price</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm text-left uppercase">Created At</th>
            <th className="px-6 py-3 font-bold text-gray-700 text-sm uppercase">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {reservation.map((reserve) => (
            <tr key={reserve.id} className="hover:bg-gray-100">
              <td className="px-6 py-4">
                <div className="relative w-32 h-20">
                  <Image src={reserve.Room.image} fill sizes="20vw" alt="room image" className="object-cover" />
                </div>
              </td>
              <td className="px-6 py-4">{reserve.User.name}</td>
              <td className="px-6 py-4">{formatDate(reserve.startDate.toString())}</td>
              <td className="px-6 py-4">{formatDate(reserve.endDate.toString())}</td>
              <td className="px-6 py-4">{reserve.Room.name}</td>
              <td className="px-6 py-4">{formatCurrency(reserve.price ?? 0)}</td>
              <td className="px-6 py-4">{formatDate(reserve.createdAt.toString())}</td>
              <td className="px-6 py-4 text-right">
                <span className="capitalize">{reserve.Payment?.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReservationList;

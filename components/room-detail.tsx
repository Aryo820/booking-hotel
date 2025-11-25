import Image from "next/image";
import { getRoomDetailById, getDisabledRoomById } from "@/lib/data";
import { notFound } from "next/navigation";
import { IoCheckmark, IoPeopleOutline } from "react-icons/io5";
import { formatCurrency } from "@/lib/utils";
import ReserveForm from "@/components/reserve-form";

const RoomDetail = async ({ roomId }: { roomId: string }) => {
  const [room, disabledDate] = await Promise.all([getRoomDetailById(roomId), getDisabledRoomById(roomId)]);
  if (!room || !disabledDate) return notFound();
  return (
    <div className="gap-8 grid lg:grid-cols-12 mx-auto px-4 py-16 max-w-screen-xl">
      <div className="md:col-span-8">
        <Image src={room.image} alt={room.name} width={770} height={430} priority className="mb-8 rounded-sm w-full" />
        <h1 className="mb-8 font-semibold text-gray-900 text-5xl">{room.name}</h1>
        <p>{room.description}</p>
        <h5 className="mt-1 py-1 font-bold text-lg">Amenities:</h5>
        <div className="grid md:grid-cols-3">
          {room.RoomAmenities.map((item) => (
            <div key={item.id} className="flex gap-1 py-1">
              <IoCheckmark className="size-5" />
              <span>{item.Amenities.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="md:col-span-4">
        <div className="bg-slate-50 px-3 py-5 border-2 border-gray-300 border-dashed rounded-md">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-2">
              <IoPeopleOutline className="size-4" />
              <span>
                {room.capacity} {room.capacity === 1 ? "Person" : "People"}
              </span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold text-gray-600 text-2xl">{formatCurrency(room.price ?? 0)}</span>
              <span className="text-gray-400 text-sm">Night</span>
            </div>
          </div>
          {/* Reservation Form */}
          <ReserveForm room={room} disabledDate={disabledDate} />
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;

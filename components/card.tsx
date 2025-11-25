import Image from "next/image";
import Link from "next/link";
import { IoPeopleOutline } from "react-icons/io5";
import { Room } from "@prisma/client";
import { formatCurrency } from "@/lib/utils";

const Card = ({ room }: { room: Room }) => {
  return (
    <div className="bg-white shadow-lg hover:shadow-sm rounded-sm transition duration-100">
      <div className="relative rounded-t-sm w-auto h-[260px]">
        <Image src={room.image} width={384} height={256} alt="room image" className="rounded-t-sm w-full h-full object-cover" />
      </div>
      <div className="p-8">
        <h4 className="font-medium text-2xl">
          <Link href={`/room/${room.id}`} className="hover:text-gray-800 transition duration-150">
            {room.name}
          </Link>
        </h4>
        <h4 className="mb-7 text-2xl">
          <span className="font-semibold text-gray-600">{formatCurrency(room.price ?? 0)}</span>
          <span className="text-gray-400 text-sm">Night</span>
        </h4>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <IoPeopleOutline />
            <span>
              {room.capacity} {room.capacity === 1 ? "Person" : "People"}
            </span>
          </div>
          <Link href={`/room/${room.id}`} className="bg-orange-400 hover:bg-orange-500 px-6 md:px-10 py-2.5 md:py-3 rounded-sm font-semibold text-white transition duration-150">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;

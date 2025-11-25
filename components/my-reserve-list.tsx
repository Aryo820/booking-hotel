import Image from "next/image";
import { getResrvationByUserId } from "@/lib/data";
import { notFound } from "next/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { differenceInCalendarDays } from "date-fns";
import Link from "next/link";

const MyReserveList = async () => {
  const reservation = await getResrvationByUserId();
  if (!reservation) return notFound();

  return (
    <div>
      {reservation.map((item) => (
        <div key={item.id} className="relative bg-white shadow mb-4 pb-4 md:pb-0">
          <div className="flex justify-between items-center bg-gray-100 px-2 py-1 rounded-t-sm">
            <h1 className="font-medium text-gray-900 text-sm truncate">Reservation ID: #{item.id}</h1>
            <div className="flex gap-1 px-3 py-2 font-normal text-sm">
              <span>Status:</span>
              <span className="font-bold uppercase">{item.Payment?.status}</span>
            </div>
          </div>
          <div className="flex md:flex-row flex-col items-start bg-white mb-4 rounded-sm md:w-full">
            <Image src={item.Room.image} width={500} height={300} className="md:rounded-none md:rounded-s-sm rounded-t-sm w-full md:w-1/3 h-60 md:h-auto object-cover" alt="image room" />
            <div className="flex items-center gap-1 mb-3 px-2 w-full font-normal text-gray-700">
              <div className="w-full">
                <div className="flex justify-between items-center font-medium text-gray-900 text-sm truncate">
                  <span>Price</span>
                  <span>{formatCurrency(item.price)}</span>
                </div>
                <div className="flex justify-between items-center font-medium text-gray-900 text-sm truncate">
                  <span>Arrival</span>
                  <span>{formatDate(item.startDate.toISOString())}</span>
                </div>
                <div className="flex justify-between items-center font-medium text-gray-900 text-sm truncate">
                  <span>Departure</span>
                  <span>{formatDate(item.endDate.toISOString())}</span>
                </div>
                <div className="flex justify-between items-center font-medium text-gray-900 text-sm truncate">
                  <span>Duration</span>
                  <span>
                    {differenceInCalendarDays(item.endDate, item.startDate)}
                    <span className="ml-1">Night</span>
                  </span>
                </div>
                <div className="flex justify-between items-center font-medium text-gray-900 text-sm truncate">
                  <span>Sub Total</span>
                  <span>{item.Payment && formatCurrency(item.Payment.amount)}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-4 flex justify-end items-end">
            {item.Payment?.status === "unpaid" ? (
              <Link href={`/checkout/${item.id}`} className="bg-orange-400 hover:bg-orange-500 px-6 py-1 rounded-md text-white">
                Pay Now
              </Link>
            ) : (
              <Link href={`/myreservation/${item.id}`} className="bg-orange-400 hover:bg-orange-500 px-5 py-1 rounded-md text-white">
                View Detail
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyReserveList;

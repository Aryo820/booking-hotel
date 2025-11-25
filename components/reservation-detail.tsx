import { getReservationById } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { differenceInCalendarDays } from "date-fns";
import { notFound } from "next/navigation";

const MyReservationDetail = async ({ reservationId }: { reservationId: string }) => {
  const reservation = await getReservationById(reservationId);
  if (!reservation) return notFound();

  return (
    <div className="bg-white shadow p-4 border border-gray-200 rounded-sm w-full">
      <div className="md:gap-5 grid md:grid-cols-2">
        <ul>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Reservation ID</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">#{reservation.id}</div>
            </div>
          </li>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Book Date</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">{formatDate(reservation.createdAt.toISOString())}</div>
            </div>
          </li>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Name</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">{reservation.User.name}</div>
            </div>
          </li>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Email</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">{reservation.User.email}</div>
            </div>
          </li>
        </ul>
        <ul>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Phone Number</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">{reservation.User.phone}</div>
            </div>
          </li>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Payment Method</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base capitalize">{reservation.Payment?.method ? reservation.Payment.method.replace("_", " ") : null}</div>
            </div>
          </li>
          <li className="py-2">
            <div className="flex items-center">
              <div className="flex-1 ms-4 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">Payment Status</p>
              </div>
              <div className="inline-flex items-center font-semibold text-gray-900 text-base">{reservation.Payment?.status}</div>
            </div>
          </li>
        </ul>
      </div>
      {/* table */}
      <div className="relative mt-3 py-6 overflow-x-auto">
        <table className="w-full text-gray-500 text-sm text-left">
          <thead className="bg-gray-50 text-gray-700 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">Room</th>
              <th className="px-6 py-3 min-w-60 md:min-w-0">Arrival</th>
              <th className="px-6 py-3">Departure</th>
              <th className="px-6 py-3">Duration</th>
              <th className="px-6 py-3 text-right">Sub Total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white border-b">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-medium text-gray-900 whitespace-nowrap">{reservation.Room.name}</span>
                  <span>Price: {formatCurrency(reservation.price)}</span>
                </div>
              </td>
              <td className="px-6 py-4">{formatDate(reservation.startDate.toISOString())}</td>
              <td className="px-6 py-4">{formatDate(reservation.endDate.toISOString())}</td>
              <td className="px-6 py-4">{differenceInCalendarDays(reservation.endDate, reservation.startDate)} Night</td>
              <td className="px-6 py-4 text-right">{reservation.Payment && formatCurrency(reservation.Payment.amount)}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td className="px-6 py-3 font-bold" colSpan={2}>
                Total
              </td>
              <td className="px-6 py-3 font-bold text-right" colSpan={3}>
                {reservation.Payment && formatCurrency(reservation.Payment.amount)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default MyReservationDetail;

import Image from "next/image";
import { getReservationById } from "@/lib/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { differenceInCalendarDays } from "date-fns";
import PaymentButton from "@/components/payment-button";

const CheckoutDetail = async ({ reservationId }: { reservationId: string }) => {
  const reservation = await getReservationById(reservationId);
  if (!reservation || !reservation.Payment) return <h1>No Reservation Found</h1>;

  const duration = differenceInCalendarDays(reservation.endDate, reservation.startDate);

  return (
    <div className="gap-5 grid md:grid-cols-2">
      <div className="order-2">
        <div className="flex md:flex-row flex-col items-start bg-white mb-3 border border-gray-200 rounded-sm md:w-full">
          <div className="relative aspect-video">
            <Image src={reservation.Room.image} width={500} height={300} className="md:rounded-none md:rounded-sm rounded-t-sm w-full object-cover aspect-video" alt="image" />
          </div>
          <div className="flex flex-col justify-between p-4 w-full leading-normal">
            <h5 className="mb-1 font-bold text-gray-900 text-4xl tracking-tight">{reservation.Room.name}</h5>
            <div className="flex items-center gap-1 text-gray-700 text-2xl">
              <div className="flex justify-center items-center gap-1">
                <span className="text-2xl">{formatCurrency(reservation.price)}</span>
                <span>/ Night</span>
              </div>
            </div>
          </div>
        </div>
        {/* Payment Button */}
        <PaymentButton reservation={reservation} />
      </div>
      <div className="bg-white px-3 py-5 border border-gray-200 rounded-sm">
        <table className="w-full">
          <tbody>
            <tr>
              <td className="py-2">Reservation ID</td>
              <td className="py-2 text-right truncate">{reservation.id}</td>
            </tr>
            <tr>
              <td className="py-2">Name</td>
              <td className="py-2 text-right truncate">{reservation.User.name}</td>
            </tr>
            <tr>
              <td className="py-2">Email</td>
              <td className="py-2 text-right truncate">{reservation.User.email}</td>
            </tr>
            <tr>
              <td className="py-2">Phone Number</td>
              <td className="py-2 text-right truncate">{reservation.User.phone}</td>
            </tr>
            <tr>
              <td className="py-2">Arrival</td>
              <td className="py-2 text-right truncate">{formatDate(reservation.startDate.toISOString())}</td>
            </tr>
            <tr>
              <td className="py-2">Departure</td>
              <td className="py-2 text-right truncate">{formatDate(reservation.endDate.toISOString())}</td>
            </tr>
            <tr>
              <td className="py-2">Duration</td>
              <td className="py-2 text-right truncate">
                <span>
                  {duration} {duration <= 1 ? "Night" : "Nights"}
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-2">Amount In Rupiah</td>
              <td className="py-2 text-right truncate">
                <span>{formatCurrency(reservation.Payment.amount)}</span>
              </td>
            </tr>
            <tr>
              <td className="py-2">Status</td>
              <td className="py-2 text-right truncate">{reservation.Payment.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckoutDetail;

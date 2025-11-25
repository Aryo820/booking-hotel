import { Metadata } from "next";
import ReservationDetail from "@/components/reservation-detail";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "My Reservation Detail",
};

const MyReservationDetail = async ({ params }: { params: { id: string } }) => {
  const reservationId = (await params).id;

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="mx-auto mt-10 px-4 py-20 max-w-screen-lg">
        {/* Reservation detail */}
        <Suspense fallback={<p>Loading...</p>}>
          <ReservationDetail reservationId={reservationId} />
        </Suspense>
      </div>
    </div>
  );
};

export default MyReservationDetail;

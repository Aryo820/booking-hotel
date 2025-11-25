import { Metadata } from "next";
import DashboardCards from "@/components/admin/dashboard-card";
import ReservationList from "@/components/admin/reservation-list";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DashboardPage = () => {
  return (
    <div className="mx-auto mt-10 px-4 py-16 max-w-screen-xl">
      <h1 className="font-bold text-gray-800 text-4xl">Dashboard</h1>
      <Suspense fallback={<p>Loading Cards...</p>}>
        <DashboardCards />
      </Suspense>
      <Suspense fallback={<p>Loading Reservation...</p>}>
        <ReservationList />
      </Suspense>
    </div>
  );
};

export default DashboardPage;

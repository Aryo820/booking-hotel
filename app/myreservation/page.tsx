import { Metadata } from "next";
import MyReserveList from "@/components/my-reserve-list";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "My Reservation",
};

const MyReservationPage = async () => {
  const session = await auth();
  if (!session || !session.user) redirect("/signin");

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="mx-auto mt-10 px-4 py-20 max-w-screen-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="mt-2 text-gray-800 text-xl">Hi, {session.user.name}</h3>
            <p className="mt-1 mb-4 font-medium">Here&apos;s Your Book History :</p>
          </div>
        </div>
        <div className="rounded-sm">
          <MyReserveList />
        </div>
      </div>
    </div>
  );
};

export default MyReservationPage;

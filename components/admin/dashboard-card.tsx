import { getRevenueAndReserve, getTotalCustomers } from "@/lib/data";
import { LuChartArea, LuShoppingCart, LuUsers } from "react-icons/lu";
import { formatCurrency } from "@/lib/utils";
import { notFound } from "next/navigation";

const DashboardCards = async () => {
  const [data, customer] = await Promise.all([getRevenueAndReserve(), getTotalCustomers()]);

  if (!data || !customer) notFound();

  return (
    <div className="gap-5 grid md:grid-cols-3 mt-2 pb-10">
      <div className="flex items-center bg-white shadow-sm rounded-md overflow-hidden">
        <div className="bg-green-400 p-4">
          <LuChartArea className="size-12 text-white" />
        </div>
        <div className="px-4 text-gray-700">
          <h3 className="text-sm tracking-wider">Total Revenue</h3>
          <p className="text-3xl">{formatCurrency(data.revenue)}</p>
        </div>
      </div>
      <div className="flex items-center bg-white shadow-sm rounded-md overflow-hidden">
        <div className="bg-red-400 p-4">
          <LuShoppingCart className="size-12 text-white" />
        </div>
        <div className="px-4 text-gray-700">
          <h3 className="text-sm tracking-wider">Total Reservation</h3>
          <p className="text-3xl">{data.reserve}</p>
        </div>
      </div>
      <div className="flex items-center bg-white shadow-sm rounded-md overflow-hidden">
        <div className="bg-blue-400 p-4">
          <LuUsers className="size-12 text-white" />
        </div>
        <div className="px-4 text-gray-700">
          <h3 className="text-sm tracking-wider">Total Customers</h3>
          <p className="text-3xl">{customer.length}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;

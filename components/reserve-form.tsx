"use client";

import { useState, useActionState } from "react";
import { addDays } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { createReserve } from "@/lib/action";
import { RoomDetailProps, DisabledDateProps } from "@/types/room";
import clsx from "clsx";

const ReserveForm = ({ room, disabledDate }: { room: RoomDetailProps; disabledDate: DisabledDateProps[] }) => {
  const StartDate = new Date();
  const EndDate = addDays(StartDate, 1);

  const [startDate, setStartDate] = useState<Date | null>(StartDate);
  const [endDate, setEndDate] = useState<Date | null>(EndDate);

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const [state, formAction, isPending] = useActionState(createReserve.bind(null, room.id, room.price ?? 0, startDate ?? new Date(), endDate ?? addDays(new Date(), 1)), null);

  const excludedDates = disabledDate.map((item) => {
    return {
      start: item.startDate,
      end: item.endDate,
    };
  });

  return (
    <div>
      <form action={formAction}>
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-900 text-sm">Arrival - Departure</label>
          <DatePicker
            selected={startDate}
            startDate={startDate}
            endDate={endDate}
            minDate={new Date()}
            selectsRange={true}
            onChange={handleDateChange}
            excludeDateIntervals={excludedDates}
            dateFormat={"dd/MM/YYYY"}
            wrapperClassName="w-full"
            className="px-4 py-2 border border-gray-300 rounded-md w-full"
          />
          <div aria-live="polite" aria-atomic="true">
            <div className="mt-2 text-red-500 text-sm">{state?.messageDate}</div>
          </div>
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-900 text-sm">Your Name</label>
          <input type="text" name="name" className="px-4 py-2 border border-gray-300 rounded-md w-full" placeholder="Full Name..." />
          <div aria-live="polite" aria-atomic="true">
            <div className="mt-2 text-red-500 text-sm">{state?.error?.name}</div>
          </div>
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-900 text-sm">Phone Number</label>
          <input type="text" name="phone" className="px-4 py-2 border border-gray-300 rounded-md w-full" placeholder="Phone Number..." />
          <div aria-live="polite" aria-atomic="true">
            <div className="mt-2 text-red-500 text-sm">{state?.error?.phone}</div>
          </div>
        </div>
        <button
          type="submit"
          className={clsx("bg-orange-400 hover:bg-orange-500 px-10 py-3 rounded-sm w-full font-semibold text-white text-center cursor-pointer", {
            "opacity-50 cursor-progress": isPending,
          })}
          disabled={isPending}>
          {isPending ? "Loading..." : "Reserve Now"}
        </button>
      </form>
    </div>
  );
};

export default ReserveForm;

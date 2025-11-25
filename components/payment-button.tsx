"use client";

import { useTransition } from "react";
import { reservationProps } from "@/types/reservation";

declare global {
  interface Window {
    snap: {
      pay: (token: string) => void;
    };
  }
}

const PaymentButton = ({ reservation }: { reservation: reservationProps }) => {
  const [isPending, startTransition] = useTransition();

  const handlePayment = async () => {
    startTransition(async () => {
      try {
        const response = await fetch("/api/payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ reservation }),
        });

        // Cek jika response tidak OK sebelum parsing JSON
        if (!response.ok) {
          throw new Error("Gagal mengambil token pembayaran");
        }

        const data = await response.json();

        // Pastikan token ada sebelum memanggil snap
        if (data.token) {
          window.snap.pay(data.token);
        } else {
          console.error("Token tidak ditemukan di response:", data);
        }
      } catch (error) {
        console.error("Payment Error:", error);
        alert("Terjadi kesalahan saat memproses pembayaran.");
      }
    });
  };

  return (
    <button
      disabled={isPending}
      onClick={handlePayment}
      className={`
        mt-2 px-10 py-4 rounded-sm w-full font-semibold text-white text-center 
        ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-orange-400 hover:bg-orange-500 cursor-pointer"}
      `}>
      {isPending ? "Processing..." : "Process Payment"}
    </button>
  );
};

export default PaymentButton;

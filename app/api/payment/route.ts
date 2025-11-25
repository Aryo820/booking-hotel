import { NextResponse } from "next/server";
import Midtrans from "midtrans-client";

const snap = new Midtrans.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
});

export const POST = async (request: Request) => {
  try {
    // 1. PERBAIKAN UTAMA: Destructuring
    // Di client kamu kirim: JSON.stringify({ reservation })
    // Maka di sini harus ambil { reservation }, bukan langsung variable reservation
    const { reservation } = await request.json();

    // Debugging: Cek apakah data masuk
    // console.log("Data Server:", reservation);

    // Validasi: Pastikan reservation dan User ada
    if (!reservation || !reservation.User) {
      return NextResponse.json({ error: "Data user atau reservasi tidak lengkap" }, { status: 400 });
    }

    const parameter = {
      transaction_details: {
        // Tips: Tambahkan timestamp agar order_id selalu unik jika user mencoba bayar ulang
        order_id: `${reservation.id}-${Math.floor(Date.now() / 1000)}`,
        // Pastikan gross_amount bulat (tanpa desimal aneh) dan > 0
        gross_amount: reservation.totalPrice || reservation.Payment?.amount || 0,
      },
      credit_card: {
        secure: true,
      },
      customer_details: {
        // Gunakan Optional Chaining (?.) untuk keamanan
        first_name: reservation.User?.name || "Customer",
        email: reservation.User?.email || "email@example.com",
      },
    };

    // 2. PERBAIKAN TOKEN: Gunakan createTransaction agar dapat token & redirect_url
    const transaction = await snap.createTransaction(parameter);

    // 3. PERBAIKAN RESPONSE: Return objek JSON { token: ... }
    // Client mengharapkan property .token
    return NextResponse.json({ token: transaction.token });
  } catch (error) {
    console.log("Midtrans Error:", error);
    return NextResponse.json({ error: "Gagal memproses pembayaran" }, { status: 500 });
  }
};

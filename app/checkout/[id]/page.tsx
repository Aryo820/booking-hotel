import { Metadata } from "next";
import { Suspense } from "react";
import CheckoutDetail from "@/components/checkout-detail";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Reservation Summary",
};

const CheckoutPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const reservationId = (await params).id;

  return (
    <div className="mx-auto mt-12 px-4 py-20 max-w-screen-xl">
      <h1 className="mb-8 font-semibold text-2xl">Reservation Summary</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <CheckoutDetail reservationId={reservationId} />
      </Suspense>
      <Script src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY} strategy="afterInteractive" />
    </div>
  );
};

export default CheckoutPage;

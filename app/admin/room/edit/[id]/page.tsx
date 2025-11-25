import { notFound } from "next/navigation";
import EditRoom from "@/components/admin/room/edit-room";
import { Suspense } from "react";

const UpdateRoomPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const roomId = (await params).id;
  if (!roomId) return notFound();

  return (
    <div className="mx-auto mt-10 px-4 py-16 max-w-screen-xl">
      <Suspense fallback={<p>Loading...</p>}>
        <EditRoom roomId={roomId} />
      </Suspense>
    </div>
  );
};

export default UpdateRoomPage;

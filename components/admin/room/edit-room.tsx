import EditForm from "@/components/admin/room/edit-form";
import { getAminities, getRoomById } from "@/lib/data";
import { notFound } from "next/navigation";

const EditRoom = async ({ roomId }: { roomId: string }) => {
  const [amenities, room] = await Promise.all([getAminities(), getRoomById(roomId)]);

  if (!amenities || !room) return notFound();
  return (
    <div>
      <h1 className="mb-4 font-bold text-gray-800 text-3xl">Edit Room</h1>
      <EditForm amenities={amenities} room={room} />
    </div>
  );
};

export default EditRoom;

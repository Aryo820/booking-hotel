import CreateForm from "@/components/admin/room/create-form";
import { getAminities } from "@/lib/data";

const CreateRoom = async () => {
  const amenities = await getAminities();
  if (!amenities) return null;
  return (
    <div>
      <h1 className="mb-4 font-bold text-gray-800 text-3xl">Create New Room</h1>
      <CreateForm amenities={amenities} />
    </div>
  );
};

export default CreateRoom;

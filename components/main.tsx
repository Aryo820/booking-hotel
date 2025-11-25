import Card from "@/components/card";
import { getRooms } from "@/lib/data";
import { notFound } from "next/navigation";

const Main = async () => {
  const rooms = await getRooms();
  if (!rooms) return notFound();
  return (
    <div className="mx-auto px-4 py-6 pb-20 max-w-screen-xl">
      <div className="gap-7 grid md:grid-cols-3">
        {rooms.map((room) => (
          <Card room={room} key={room.id} />
        ))}
      </div>
    </div>
  );
};

export default Main;

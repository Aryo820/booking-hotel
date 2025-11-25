import { deleteRoom } from "@/lib/action";
import { IoTrashOutline, IoPencil } from "react-icons/io5";
import Link from "next/link";

export const EditButton = ({ id }: { id: string }) => {
  return (
    <Link href={`/admin/room/edit/${id}`} className="hover:bg-gray-200 p-1 rounded-sm">
      <IoPencil className="size-5" />
    </Link>
  );
};

export const DeleteButton = ({ id, image }: { id: string; image: string }) => {
  const DeleteRoomWithId = deleteRoom.bind(null, id, image);
  return (
    <form action={DeleteRoomWithId}>
      <button className="hover:bg-gray-200 p-1 rounded-sm cursor-pointer">
        <IoTrashOutline className="size-5" />
      </button>
    </form>
  );
};

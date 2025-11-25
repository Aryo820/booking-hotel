"use client";
import { useRef, useState, useTransition } from "react";
import { useActionState } from "react";
import { updateRoom } from "@/lib/action";
import { type PutBlobResult } from "@vercel/blob";
import { IoCloudUploadOutline, IoTrashOutline } from "react-icons/io5";
import Image from "next/image";
import { BarLoader } from "react-spinners";
import { Amenities } from "@prisma/client";
import { RoomProps } from "@/types/room";
import clsx from "clsx";

const EditForm = ({ amenities, room }: { amenities: Amenities[]; room: RoomProps }) => {
  const inputFileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(room.image);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const handleUpload = () => {
    if (!inputFileRef.current?.files) return null;
    const file = inputFileRef.current.files[0];
    const formData = new FormData();
    formData.set("file", file);
    startTransition(async () => {
      try {
        const response = await fetch("/api/upload", {
          method: "PUT",
          body: formData,
        });
        const data = await response.json();
        if (response.status !== 200) {
          setMessage(data.message);
        }
        const img = data as PutBlobResult;
        setImage(img.url);
      } catch (error) {
        console.log(error);
      }
    });
  };

  const deleteImage = (image: string) => {
    startTransition(async () => {
      try {
        await fetch(`/api/upload/?imageUrl=${image}`, {
          method: "DELETE",
        });
        setImage("");
      } catch (error) {
        console.log(error);
      }
    });
  };

  const [state, formAction, isPending] = useActionState(updateRoom.bind(null, image, room.id), null);

  const checkedAminities = room.RoomAmenities.map((item) => item.amenitiesId);

  return (
    <form action={formAction}>
      <div className="gap-5 grid md:grid-cols-12">
        <div className="col-span-8 bg-white p-4">
          <div className="mb-4">
            <input type="text" name="name" defaultValue={room.name} className="px-4 py-2 border border-gray-400 rounded-sm w-full" placeholder="Room Name..." />
            <div aria-live="polite" aria-atomic="true">
              <span className="mt-2 text-red-500 text-sm">{state?.error?.name}</span>
            </div>
          </div>
          <div className="mb-4">
            <textarea name="description" rows={8} defaultValue={room.description} className="px-4 py-2 border border-gray-400 rounded-sm w-full" placeholder="Description"></textarea>
            <div aria-live="polite" aria-atomic="true">
              <span className="mt-2 text-red-500 text-sm">{state?.error?.description}</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 mb-4">
            {amenities.map((item) => (
              <div className="flex items-center mb-4" key={item.id}>
                <input type="checkbox" name="amenities" defaultValue={item.id} defaultChecked={checkedAminities.includes(item.id)} className="border-gray-300 rounded w-4 h-4 text-blue-600" />
                <label className="ms-2 font-medium text-green-900 text-sm capitalize">{item.name}</label>
              </div>
            ))}

            <div aria-live="polite" aria-atomic="true">
              <span className="mt-2 text-red-500 text-sm">{state?.error?.amenities}</span>
            </div>
          </div>
        </div>
        <div className="col-span-4 bg-white p-4">
          <label htmlFor="input-file" className="relative flex flex-col justify-center items-center bg-gray-50 mb-4 border-2 border-gray-300 border-dashed rounded-md aspect-video cursor-pointer">
            <div className="z-10 flex flex-col justify-center items-center pt-5 pb-6 text-gray-500">
              {pending ? <BarLoader /> : null}
              {image ? (
                <button type="button" onClick={() => deleteImage(image)} className="top-1 right-1 absolute flex justify-center items-center bg-transparent hover:bg-red-400 rounded-sm size-6 text-white">
                  <IoTrashOutline className="size-4 text-transparent hover:text-white" />
                </button>
              ) : (
                <div className="flex flex-col justify-center items-center">
                  <IoCloudUploadOutline className="size-8" />
                  <p className="mb-1 font-bold text-sm">Select Image</p>
                  {message ? <p className="text-red-500 text-xs">{message}</p> : <p className="text-xs">SVG, PNG, JPG, or Others (Max: 5MB)</p>}
                </div>
              )}
            </div>
            {!image ? (
              <input type="file" ref={inputFileRef} onChange={handleUpload} id="input-file" className="hidden" />
            ) : (
              <Image src={image} alt="image" width={640} height={360} className="absolute rounded-md object-cover aspect-video" />
            )}
          </label>
          <div className="mb-4">
            <input type="text" name="capacity" defaultValue={room.capacity} className="px-4 py-2 border border-gray-400 rounded-sm w-full" placeholder="Capacity..." />
            <div aria-live="polite" aria-atomic="true">
              <span className="mt-2 text-red-500 text-sm">{state?.error?.capacity}</span>
            </div>
          </div>
          <div className="mb-4">
            <input type="text" name="price" defaultValue={room.price ?? ""} className="px-4 py-2 border border-gray-400 rounded-sm w-full" placeholder="Price..." />
            <div aria-live="polite" aria-atomic="true">
              <span className="mt-2 text-red-500 text-sm">{state?.error?.price}</span>
            </div>
          </div>
          {/* General Message */}
          {state?.message ? (
            <div className="bg-red-200 mb-4 p-2">
              <span className="mt-2 text-gray-700 text-sm">{state.message}</span>
            </div>
          ) : null}
          <button
            type="submit"
            className={clsx("bg-orange-400 hover:bg-orange-500 px-6 md:px-1 py-2.5 w-full font-semibold text-white text-lg cursor-pointer", {
              "opacity-50 cursor-progress": isPending,
            })}
            disabled={isPending}>
            {isPending ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditForm;

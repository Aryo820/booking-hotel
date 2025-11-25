"use server";

import { prisma } from "@/lib/prisma";
import { ContactSchema, RoomSchema, ReserveSchema } from "@/lib/zod";
import { redirect } from "next/navigation";
import { del } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { differenceInCalendarDays } from "date-fns";

export const saveRoom = async (image: string, prevstate: unknown, FormData: FormData) => {
  if (!image) return { message: "Image is Required" };

  const rawData = {
    name: FormData.get("name"),
    description: FormData.get("description"),
    capacity: FormData.get("capacity"),
    price: FormData.get("price"),
    amenities: FormData.getAll("amenities"),
  };

  const validatedFields = RoomSchema.safeParse(rawData);
  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { name, description, price, capacity, amenities } = validatedFields.data;

  try {
    await prisma.room.create({
      data: {
        name,
        description,
        image,
        price,
        capacity,
        RoomAmenities: {
          createMany: {
            data: amenities.map((item) => ({
              amenitiesId: item,
            })),
          },
        },
      },
    });
  } catch (error) {
    console.log(error);
  }
  redirect("/admin/room");
};

export const ContactMessage = async (prevstate: unknown, FormData: FormData) => {
  const validatedFields = ContactSchema.safeParse(Object.fromEntries(FormData.entries()));

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }
  const { name, email, subject, message } = validatedFields.data;

  try {
    await prisma.contact.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });
    return { message: "Thanks For Contacting Us" };
  } catch (error) {
    console.log(error);
  }
};

// Delete Room
export const deleteRoom = async (id: string, image: string) => {
  try {
    await del(image);
    await prisma.room.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    console.log(error);
  }
  revalidatePath("/admin/room");
};

// Update Room
export const updateRoom = async (image: string, roomId: string, prevstate: unknown, FormData: FormData) => {
  if (!image) return { message: "Image is Required" };

  const rawData = {
    name: FormData.get("name"),
    description: FormData.get("description"),
    capacity: FormData.get("capacity"),
    price: FormData.get("price"),
    amenities: FormData.getAll("amenities"),
  };

  const validatedFields = RoomSchema.safeParse(rawData);
  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  const { name, description, price, capacity, amenities } = validatedFields.data;

  try {
    await prisma.$transaction([
      prisma.room.update({
        where: { id: roomId },
        data: {
          name,
          description,
          image,
          price,
          capacity,
          RoomAmenities: {
            deleteMany: {},
          },
        },
      }),
      prisma.roomAmenities.createMany({
        data: amenities.map((item) => ({
          roomId,
          amenitiesId: item,
        })),
      }),
    ]);
  } catch (error) {
    console.log(error);
  }
  revalidatePath("/admin/room");
  redirect("/admin/room");
};

export const createReserve = async (roomId: string, price: number, startDate: Date, endDate: Date, prevstate: unknown, FormData: FormData) => {
  const session = await auth();
  if (!session || !session.user || !session.user.id) redirect(`/signin?redirect_url=room/${roomId}`);

  const rowData = {
    name: FormData.get("name"),
    phone: FormData.get("phone"),
  };

  const validatedFields = ReserveSchema.safeParse(rowData);
  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, phone } = validatedFields.data;
  const night = differenceInCalendarDays(endDate, startDate);
  if (night <= 0) return { messageDate: "Date Must Be At Least 1 Night" };

  const total = night * price;

  let reservationId;
  try {
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        data: {
          name,
          phone,
        },
        where: {
          id: session.user.id,
        },
      });
      const reservation = await tx.reservation.create({
        data: {
          startDate: startDate,
          endDate: endDate,
          price: price,
          roomId: roomId,
          userId: session.user.id as string,
          Payment: {
            create: {
              amount: total,
            },
          },
        },
      });
      reservationId = reservation.id;
    });
  } catch (error) {
    console.log(error);
  }
  redirect(`/checkout/${reservationId}`);
};

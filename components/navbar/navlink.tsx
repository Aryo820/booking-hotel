"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { IoClose, IoMenu } from "react-icons/io5";
import { useSession, signOut } from "next-auth/react";
import clsx from "clsx";

const NavLink = () => {
  const [open, setIsOpen] = useState(false);
  const { data: session } = useSession();
  return (
    <>
      {session?.user ? (
        <div className="flex justify-end items-center md:order-2">
          <div className="md:block bg-gray-50 md:me-0 border rounded-full focus:ring-gray-300 text-sm hideen">
            <Image className="rounded-full size-8" src={session.user.image || "avatar.svg"} width={64} height={64} alt="avatar" />
          </div>
          <div className="flex items-center">
            <button onClick={() => signOut()} className="hidden md:block bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-sm text-gray-700 cursor-pointer">
              Sign Out
            </button>
          </div>
        </div>
      ) : null}
      <button onClick={() => setIsOpen(!open)} className="md:hidden inline-flex justify-center items-center hover:bg-gray-100 p-2 rounded-md text-gray-500 text-sm">
        {!open ? <IoMenu className="size-8"></IoMenu> : <IoClose className="size-8"></IoClose>}
      </button>
      <div
        className={clsx("md:block w-full md:w-auto", {
          hidden: !open,
        })}>
        <ul className="flex md:flex-row flex-col md:items-center md:space-x-10 bg-gray-50 md:bg-white mt-4 md:mt-0 p-4 md:p-0 md:border-0 rounded-sm font-semibold text-sm uppercase">
          <li>
            <Link href="/" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
              About
            </Link>
          </li>
          <li>
            <Link href="/room" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
              Room
            </Link>
          </li>
          <li>
            <Link href="/contact" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
              Contact
            </Link>
          </li>
          {session && (
            <>
              <li>
                <Link href="/myreservation" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
                  My Reservation
                </Link>
              </li>
              {session.user.role === "admin" && (
                <>
                  <li>
                    <Link href="/admin/dashboard" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin/room" className="block md:hover:bg-transparent hover:bg-gray-100 md:p-0 px-3 py-2 rounded-sm text-gray-800">
                      Manage Room
                    </Link>
                  </li>
                </>
              )}
            </>
          )}
          {session ? (
            <li className="pt-2 md:pt-0">
              <button onClick={() => signOut()} className="md:hidden bg-red-400 hover:bg-red-600 px-4 py-2.5 rounded-sm text-white cursor-pointer">
                Sign out
              </button>
            </li>
          ) : (
            <li className="pt-2 md:pt-0">
              <Link href="/signin " className="bg-orange-400 hover:bg-orange-500 px-6 py-2.5 rounded-sm text-white">
                Sign in
              </Link>
            </li>
          )}
        </ul>
      </div>
    </>
  );
};

export default NavLink;

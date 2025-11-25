import Link from "next/link";
import Image from "next/image";
import NavLink from "@/components/navbar/navlink";

const navbar = () => {
  return (
    <div className="top-0 z-20 fixed bg-white shadow-sm w-full">
      <div className="flex flex-warp justify-between items-center mx-auto max-w-screen-xl p4">
        <Link href="/">
          <Image src="/logo1.png" width={128} height={60} alt="logo" priority />
        </Link>
        <NavLink />
      </div>
    </div>
  );
};

export default navbar;

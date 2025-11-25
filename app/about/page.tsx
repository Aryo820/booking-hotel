import { Metadata } from "next";
import Image from "next/image";
import { IoEyeOutline, IoLocateOutline } from "react-icons/io5";
import HeaderSection from "@/components/header-section";

export const metadata: Metadata = {
  title: "About",
  description: "Who We Are",
};
const Page = () => {
  return (
    <div>
      <HeaderSection title="About Us" subTitle="Lorem ipsum dolor sit amet." />
      <div className="mx-auto px-4 py-20 max-w-screen-xl">
        <div className="gap-8 grid md:grid-cols-2">
          <Image src="/about-image.jpg" width={650} height={579} alt="about image" />
          <div>
            <h1 className="font-semibold text-gray-900 text-5xl">Who We Are</h1>
            <p className="py-5 text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Error modi, quae numquam est in magnam recusandae vel quisquam consequatur corrupti?</p>
            <ul className="space-y-6 pt-8 list-item">
              <li className="flex gap-5">
                <div className="flex-none mt-1">
                  <IoEyeOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-semibold text-lg">Vision :</h4>
                  <p className="text-gray-600">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore ea odit delectus quam a unde?</p>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="flex-none mt-1">
                  <IoLocateOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1 font-semibold text-lg">Mission :</h4>
                  <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consectetur repellat ratione fugiat aliquam deserunt optio alias id minima aliquid itaque!</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

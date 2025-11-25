import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image src="/hero.jpg" alt="hero image" fill className="object-center object-cover" priority />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="z-10 relative flex justify-center items-center w-full h-full">
        <div className="mx-auto px-4 max-w-5xl text-center">
          <h1 className="mb-4 font-extrabold text-5xl md:text-7xl leading-tight">Book Your Luxury Room</h1>
          <p className="mb-8 text-gray-300 text-xl md:text-2xl">Get Special Offer Just For You Today</p>
          <div className="flex sm:flex-row flex-col sm:justify-center gap-4">
            <Link href="/room" className="bg-orange-500 hover:bg-orange-600 hover:shadow-xl px-8 md:px-10 py-3 font-semibold text-lg hover:scale-105 transition transform">
              Book Now
            </Link>
            <Link href="/contact" className="bg-transparent hover:bg-orange-500 hover:shadow-xl px-8 md:px-10 py-3 border-2 border-orange-500 font-semibold text-lg hover:scale-105 transition transform">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

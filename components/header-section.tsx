import Image from "next/image";

const HeaderSection = ({ title, subTitle }: { title: string; subTitle: string }) => {
  return (
    <header className="relative h-60 overflow-hidden text-white">
      <div className="absolute inset-0">
        <Image src="/hero.jpg" alt="Header Image" fill className="w-full h-full object-center object-cover" />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="relative flex flex-col justify-center items-center pt-14 h-60 text-center">
        <h1 className="font-bold text-5xl capitalize leading-tight">{title}</h1>
        <p className="text-gray-300 text-xl">{subTitle}</p>
      </div>
    </header>
  );
};

export default HeaderSection;

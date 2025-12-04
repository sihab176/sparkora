import Image from "next/image";
import React from "react";

const MoutFeelSection = () => {
  return (
    <section className="max-w-7xl mx-auto">
      <h1
        className="
        uppercase text-[160px] font-extrabold 
        bg-[url('/texture.png')] 
        bg-cover bg-center 
        text-transparent bg-clip-text bg-[#2b9348] text-center "
      >
        Mouthfeels
      </h1>

      <section className="grid grid-cols-12">
        <div className="col-span-4">
          <div className="relative  w-[290px] overflow-hidden">
            <Image src="/splat-black.png" alt="bg " width={280} height={280} />
            <div className="w-[190px]  overflow-hidden  absolute top-[10%] left-[25%] text-white text-center">
              <h1 className="text-2xl uppercase font-semibold">Light Digestion</h1>
              <p className="text-sm text-gray-300">
                Carbonation sometimes reduces bloating and supports digestion.
              </p>
            </div>
          </div>
          <div className="relative  left-[40%] -top-10">
            <Image src="/splat-black.png" alt="bg " width={280} height={280} />
            <div className="w-[190px] absolute top-[13%] left-[17%] text-white text-center">
              <h1 className="text-2xl uppercase font-semibold">Cool Refreshment</h1>
              <p className="text-sm text-gray-300">
                Cold soft drink provides quick cooling and refreshment instantly.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-4"></div>

        <div className="col-span-4">
          <h4 className="text-gray-600 text-xl">Reward Center Activate</h4>
          <h1 className="text-8xl font-bold  uppercase mb-6">
            no the because we can
          </h1>

          <p className="flex flex-wrap gap-4">
            <span className= " -rotate-2 bg-blue-200 rounded-full px-4 py-2 border-2 border-blue-400">
              Energy Boost
            </span>
            <span className=" rotate-6 bg-[#cdb4db] rounded-full px-4 py-2 border-2 border-[#c18fdb]">
              Energy Boost
            </span>
            <span className= " -rotate-5 bg-[#ff758f] rounded-full px-4 py-2 border-2 border-[rgb(245,76,107)]">
              Energy Boost
            </span>
            <span className=" -rotate-6 bg-[#dedbd2] rounded-full px-4 py-2 border-2 border-[#d8c897]">
              Energy Boost
            </span>
            <span className="  rotate-2 bg-[#86cc9a] rounded-full px-4 py-2 border-2 border-[#2b9348]">
              Energy Boost
            </span>
          </p>
        </div>
      </section>
    </section>
  );
};

export default MoutFeelSection;

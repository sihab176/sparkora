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
        text-transparent bg-clip-text bg-red-600 text-center "
      >
        Mouthfeels
      </h1>

      <section className="grid grid-cols-12">
        <div className="col-span-4">
          <div className="relative w-full h-full">
            <Image src="/splat-black.png" alt="bg " width={280} height={280} />
            <div className="w-[13vw] absolute top-[16%] left-[8%] text-white text-center">
              <h1 className="text-2xl uppercase ">hello</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Quibusdam.
              </p>
            </div>
          </div>
          <div className="relative w-full h-full left-[40%] -top-67">
            <Image src="/splat-black.png" alt="bg " width={280} height={280} />
            <div className="w-[13vw] absolute top-[16%] left-[8%] text-white text-center">
              <h1 className="text-2xl uppercase ">hello</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Quibusdam.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-4"></div>

        <div className="col-span-4">
          <h4></h4>
          <h1 className="text-8xl font-bold  uppercase">
            no the because we can
          </h1>

          <p className="flex flex-wrap gap-6">
            <span className= " -rotate-2 bg-blue-200 rounded-full px-3 py-2 border-2 border-blue-800">
              Energy Boost
            </span>
            <span className=" rotate-6 bg-blue-200 rounded-full px-3 py-2 border-2 border-blue-800">
              Energy Boost
            </span>
            <span className= " -rotate-5 bg-blue-200 rounded-full px-3 py-2 border-2 border-blue-800">
              Energy Boost
            </span>
            <span className=" -rotate-6 bg-blue-200 rounded-full px-3 py-2 border-2 border-blue-800">
              Energy Boost
            </span>
            <span className="  rotate-2 bg-blue-200 rounded-full px-3 py-2 border-2 border-blue-800">
              Energy Boost
            </span>
          </p>
        </div>
      </section>
    </section>
  );
};

export default MoutFeelSection;

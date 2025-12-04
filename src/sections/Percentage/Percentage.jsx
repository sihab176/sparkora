
import Image from "next/image";
import React from "react";

const Percentage = () => {


  return (
    <section id="bottleSection" className="grid grid-cols-12 max-w-7xl mx-auto py-28 ">
      {/* first section */}
      <div className="col-span-4">
        <h4 className="text-xl mb-4">𝔘𝔫𝔩𝔦𝔪𝔦𝔱𝔢𝔡 𝔯𝔢𝔩𝔢𝔞𝔰𝔢</h4>
        <h1
          className="
        uppercase text-8xl font-extrabold 
        bg-[url('/texture.png')] 
        bg-cover bg-center 
        text-transparent bg-clip-text bg-black
  "
        >
          India paleale
        </h1>
        <p className="mt-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
          dignissimos vel, maxime debitis illum laboriosam ipsum sed dolor
          tempora eos perspiciatis provident similique. Doloribus, ipsum.
        </p>
        <button className="btn px-9 py-5 mt-6 bg-black text-white uppercase">
          Buy now
        </button>
      </div>
      {/* second section */}
      <div className=" col-span-4">
        <Image
          id="bottle"
          src="/middlebottle.png"
          alt=""
          width={800}
          height={580}
          className="h-[550px] w-[550px] rotate-10 "
        />
      </div>
      {/* third section */}
      <div className="border col-span-4 p-4">
        <div className="px-5 ">
          <h4 className="text-xl font-semibold">ABV</h4>
          <p className="pb-3 border-b-2">Publish by SPARKORA</p>
          <article className="flex justify-between gap-6">
            <h1 className="text-6xl font-bold">6.3%</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Excepturi.
            </p>
          </article>
        </div>
        <div className="px-5 pt-3">
          <h4 className="text-xl font-semibold">IBU</h4>
          <p className="pb-3 border-b-2">Publish by SPARKORA</p>
          <article className="flex justify-between gap-6">
            <h1 className="text-6xl font-bold">6.3%</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi
              dolorum harum nostrum dolorem.
            </p>
          </article>
        </div>
        <div className="px-5 pt-3 ">
          <h4 className="text-xl font-semibold">IBU</h4>
          <p className="pb-3 border-b-2">Publish by SPARKORA</p>
          <article className="flex justify-between gap-6">
            <h1 className="text-6xl font-bold">6.3%</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi
              dolorum harum nostrum dolorem.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Percentage;

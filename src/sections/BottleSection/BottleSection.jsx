import Image from "next/image";
import React from "react";

const BottleSection = () => {
  return (
    <section className="h-dvh pt-16 bg-[#99d98c]">
      <h1
        className="
        uppercase text-[100px] font-extrabold 
        bg-[url('/texture.png')] 
        bg-cover bg-center 
        text-transparent bg-clip-text bg-[#1b2061] text-center "
      >
        Year round
      </h1>

      {/* bottle section */}
      <section className="grid grid-cols-5">
        {/* div 1 */}
        <div className="text-center w-[250px]">
          <Image src="/apple.png" alt="bottle1" width={300} height={300} className="h-[300px] w-[250px]"  />
          <h1 className="font-semibold t">
            COOL APPLE <br />
            <span>Price: $300</span>
          </h1>
        </div>
        <div className="text-center w-[250px]">
          <Image src="/blueBari.png" alt="bottle1" width={300} height={300} className="h-[300px] w-[250px]" />
          <h1 className="font-semibold t">
            COOL APPLE <br />
            <span>Price: $300</span>
          </h1>
        </div>
        <div></div>
        <div className="text-center w-[250px]">
          <Image src="/orange.png" alt="bottle1" width={300} height={300} className="h-[300px] w-[250px]" />
          <h1 className="font-semibold t">
            COOL APPLE <br />
            <span>Price: $300</span>
          </h1>
        </div>
        <div className="text-center w-[250px]">
          <Image src="/GreenBari.png" alt="bottle1" width={300} height={300} className="h-[300px] w-[250px]" />
          <h1 className="font-semibold t">
            COOL APPLE <br />
            <span>Price: $300</span>
          </h1>
        </div>
      </section>
    </section>
  );
};

export default BottleSection;

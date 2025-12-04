import React from "react";

const Navbar = () => {
  return (
    <section className="">
      <div className="flex items-center justify-between  py-4  px-9">
        <h1 className="text-3xl font-bold uppercase">sparkora</h1>

        <div className="flex items-center space-x-5">
          <div className="hidden space-x-1 md:inline-flex">
            <a href="#" className="px-4 ">
              Features
            </a>
            <a href="#" className="px-4  ">
              Pricing
            </a>
            <a href="#" className="px-4 ">
              Blog
            </a>
            <a href="#" className="px-4 ">
              Company
            </a>
            <a href="#" className="px-4 ">
              Sign in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Navbar;

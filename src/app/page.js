"use client"
import Navbar from "@/Components/Navbar/Navbar";
import BottleSection from "@/sections/BottleSection/BottleSection";
import HeroSection from "@/sections/HeroSection/HeroSection";
import MoutFeelSection from "@/sections/MoutFeelSection/MoutFeelSection";
import Percentage from "@/sections/Percentage/Percentage";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger,ScrollSmoother)

export default function Home() {

  useGSAP(()=>{
    ScrollSmoother.create({
   
      smooth:3,
      effects:true
    })
      gsap.to("#bottle", {
    scrollTrigger: {
      trigger: "#main",
      start: "top top",
      end: "bottom  bottom", 
      scrub: true,
      markers:true,
      
      
    },
    y: 2330,        // নিচের দিকে যাবে
    scale: 0.3,    // ছোট হবে
    ease: "none",
    rotate:-6
    
  });
  })

  return (
    <section >
      <Navbar/>

      <div  id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection/>
     <div id="main">
         <div className="bg-[#dee2e6]">
          <Percentage/>
        </div>
          <MoutFeelSection/>
          <BottleSection/>
     </div>
        </div>
      </div>
    </section>
  );
}

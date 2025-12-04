import Navbar from "@/Components/Navbar/Navbar";
import HeroSection from "@/sections/HeroSection/HeroSection";
import MoutFeelSection from "@/sections/MoutFeelSection/MoutFeelSection";
import Percentage from "@/sections/Percentage/Percentage";


export default function Home() {
  return (
    <section>
      <Navbar/>
      <HeroSection/>
      <section className="bg-[#dee2e6]">
        <Percentage/>
      </section>
      <MoutFeelSection/>
    </section>
  );
}

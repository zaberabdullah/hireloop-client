import StatsSection from "@/components/StatsSection";
import Image from "next/image";
import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <StatsSection />
    </div>
  );
}

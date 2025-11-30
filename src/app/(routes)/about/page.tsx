import { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";

export const metadata: Metadata = {
  title: "About | Meghana Chiramani",
  description: "Learn more about Meghana Chiramani - Master's in Computer Science student at University of Bridgeport",
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-20">
        <About />
        <Skills />
      </div>
    </>
  );
}
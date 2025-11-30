import { Hero } from "@/components/sections/hero";
import { SkillsShowcase } from "@/components/home/skills-showcase";
import { Analytics } from "@vercel/analytics/next"
export default function HomePage() {
  return (
    <>
      <Hero />
      <SkillsShowcase />
    </>
  );
}
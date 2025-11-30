import { Metadata } from "next";
import { BlogSection } from "@/components/sections/blog";

export const metadata: Metadata = {
  title: "Blog | Meghana Chiramani",
  description: "Insights on technology, development, and innovation from Meghana Chiramani",
};

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-20">
      <BlogSection />
    </main>
  );
}

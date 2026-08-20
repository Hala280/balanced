import { Hero } from "@/components/home/hero";
import { GenderPanels } from "@/components/home/gender-panels";
import { CategoryRail } from "@/components/home/category-rail";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Statement } from "@/components/home/statement";
import { Making } from "@/components/home/making";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GenderPanels />
      <CategoryRail />
      <NewArrivals />
      <Statement />
      <Making />
    </>
  );
}

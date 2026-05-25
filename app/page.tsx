import { Hero } from "@/components/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { CompletedProjects } from "@/components/CompletedProjects";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { CallToAction } from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CompletedProjects />
      <WhyChooseUs />
      <CallToAction />
    </>
  );
}

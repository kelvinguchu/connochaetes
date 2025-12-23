import {
  Hero,
  Categories,
  Adventures,
  FeaturedTours,
  Testimonials,
  AboutSection,
  CTASection,
} from "@/components/home";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedTours />
      <AboutSection />
      <Adventures />
      <Testimonials />
      <CTASection />
    </main>
  );
}

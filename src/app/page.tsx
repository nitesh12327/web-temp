import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedStays from "@/components/FeaturedStays";
import Experiences from "@/components/Experiences";
import Testimonials from "@/components/Testimonials";
import Journal from "@/components/Journal";
import Membership from "@/components/Membership";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <FeaturedStays />
      <Experiences />
      <Marquee tone="light" />
      <Testimonials />
      <Journal />
      <Membership />
      <Footer />
    </main>
  );
}

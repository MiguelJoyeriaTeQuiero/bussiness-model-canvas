import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import BusinessCanvas from "@/components/canvas/BusinessCanvas";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <BrandStory />
        <BusinessCanvas />
      </main>
      <Footer />
    </>
  );
}

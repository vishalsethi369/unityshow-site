import Nav         from "@/components/Nav";
import Hero        from "@/components/Hero";
import LightTheWorld from "@/components/LightTheWorld";
import WhyUnity    from "@/components/WhyUnity";
import Experience  from "@/components/Experience";
import UnityMessage from "@/components/UnityMessage";
import Speakers    from "@/components/Speakers";
import Mosaic      from "@/components/Mosaic";
import Partners    from "@/components/Partners";
import Vision      from "@/components/Vision";
import CTA         from "@/components/CTA";
import Footer      from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LightTheWorld />
        <WhyUnity />
        <Experience />
        <UnityMessage />
        <Speakers />
        <Mosaic />
        <Partners />
        <Vision />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

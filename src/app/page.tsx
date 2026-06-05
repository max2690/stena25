import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Advantages } from "@/components/sections/Advantages";
import { Comparison } from "@/components/sections/Comparison";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { Locations } from "@/components/sections/Locations";
import { Prices } from "@/components/sections/Prices";
import { FAQ } from "@/components/sections/FAQ";
import { SeoText } from "@/components/sections/SeoText";
import { ContactForm } from "@/components/sections/ContactForm";
import { BeforeAfter } from "@/components/sections/BeforeAfter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Advantages />
      <Comparison />
      <Process />
      <Gallery />
      <Locations />
      <Prices />
      <FAQ />
      <SeoText />
      <ContactForm />
      <BeforeAfter />
    </>
  );
}

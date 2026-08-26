import { About } from "@/components/About";
import { Concept } from "@/components/Concept";
import { Contact } from "@/components/Contact";
import { Event } from "@/components/Event";
import { Hero } from "@/components/Hero";
import { Offer } from "@/components/Offer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Concept />
        <Event />
        <Offer />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

import Nav from "@/components/Nav";
import FV from "@/components/FV";
import { Empathy, Pillars } from "@/components/Empathy";
import MidCTA from "@/components/MidCTA";
import Instructor from "@/components/Instructor";
import Voice from "@/components/Voice";
import Plan from "@/components/Plan";
import FAQ from "@/components/FAQ";
import { FinalCTA, Footer, StickyCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <FV />
        <Empathy />
        <Pillars />
        <MidCTA />
        <Instructor />
        <Voice />
        <Plan />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}

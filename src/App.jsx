import { Nav } from "@/components/Nav/Nav";
import { Hero } from "@/components/Hero/Hero";
import { WhyDronex } from "@/components/WhyDronex/WhyDronex";
import { BuildSmarter } from "@/components/BuildSmarter/BuildSmarter";
import { WhyDronexAI } from "@/components/WhyDronexAI/WhyDronexAI";
import { PoweringFuture } from "@/components/PoweringFuture/PoweringFuture";
import { Possibilities } from "@/components/Possibilities/Possibilities";
import { Scalable } from "@/components/Scalable/Scalable";
import { Footer } from "@/components/Footer/Footer";
import "./styles.css";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhyDronex />
        <BuildSmarter />
        <WhyDronexAI />
        <PoweringFuture />
        <Possibilities />
        <Scalable />
      </main>
      <Footer />
    </>
  );
}

export default App;

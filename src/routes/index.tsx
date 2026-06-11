import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import {
  Hero,
  WhyDronex,
  BuildSmarter,
  WhyDronexAI,
  PoweringFuture,
  Possibilities,
  Scalable,
  Footer,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dronex — Your Key to the AI-Driven Utility Ecosystem" },
      { name: "description", content: "Dronex bridges the physical and digital worlds with AI, blockchain, and automation — powering the next generation of autonomous drone systems." },
      { property: "og:title", content: "Dronex — AI-Driven Utility Ecosystem" },
      { property: "og:description", content: "Smarter, safer, and built for the real world. Real-time transactions, blockchain security, and intelligent automation." },
    ],
  }),
  component: Index,
});

function Index() {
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

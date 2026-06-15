import bust from "@/assets/a (7).png";
import globe from "@/assets/a (6).png";
import flow from "@/assets/a (5).png";
import brain from "@/assets/a (4).png";
import "./WhyDronex.css";

const archData = [
  { img: bust, title: "Instant Execution", text: "Execute operations with near-zero delay. Dronex enables ultra-fast responses for time-sensitive environments." },
  { img: globe, title: "Trusted Security", text: "Backed by blockchain, every transaction and action is recorded, encrypted, and protected from manipulation." },
  { img: flow, title: "Seamless Integration", text: "Easily connect with systems across industries. Dronex adapts to logistics, agriculture, defense, and more." },
  { img: brain, title: "Intelligent Processing", text: "AI-driven performance ensures smarter decisions, optimized efficiency, and continuous learning over time." },
];

export function WhyDronex() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <h2 >Why Dronex?</h2>
          <h2>It's Smarter, Safer, and Built for the Real World</h2>
          <p>
            Dronex brings together AI, blockchain, and automation to power the next generation of
            connected systems. Whether flying, analyzing, or processing, Dronex makes every action
            faster, more secure, and fully decentralized — giving you full control in real-time.
          </p>
        </div>
        <div className="arches">
          {archData.map((a) => (
            <article key={a.title} className="arch">
              <img src={a.img} alt={a.title} loading="lazy" />
              <div className="arch-body">
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

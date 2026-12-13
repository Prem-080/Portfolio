import React from "react";
import {
  Home,
  About,
  Projects,
  Contact,
  SectionBorder,
  Skills,
  Experience,
} from "../components/index";

function HomePage() {
  return (
    <>
      <div className="bg-background">
        <Home />
        <SectionBorder>
          <About />
        </SectionBorder>
        <Skills />
        <Projects />
        <section id="coding" className="w-full p-8 lg:p-12 lg:pt-18">
          <h2 className="text-primary font-mono tracking-widest">$ ls <span className="text-foreground">coding/</span><span className="animate-pulse">_</span></h2>
          <div className="max-w-5xl mx-auto mt-8 border border-border rounded-xl p-5">
            <h3 className="text-xl font-semibold text-foreground">Competitive Programming</h3>
            <p className="text-sm text-muted-foreground mt-2">DSA practice, coding profiles and contest activity.</p>
            <a href="https://codolio.com/profile/Prem080" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-primary hover:underline">View Codolio profile ↗</a>
          </div>
        </section>
        <section id="achievements" className="w-full p-8 lg:p-12 lg:pt-18">
          <h2 className="text-primary font-mono tracking-widest">$ ls <span className="text-foreground">competitions/</span><span className="animate-pulse">_</span></h2>
          <div className="max-w-5xl mx-auto mt-8 border-l border-border pl-5 space-y-6">
            {[{name:"TCS CodeVita",detail:"Round 1 participation · December 2026"},{name:"TCS HackQuest",detail:"Cybersecurity competition participation · December 2026"}].map(event => (
              <article key={event.name}>
                <h3 className="text-lg font-semibold text-foreground">{event.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{event.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <Experience />
        <Contact />
      </div>
    </>
  );
}

export default HomePage;

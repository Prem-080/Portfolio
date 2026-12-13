import React from "react";
import {
  Home,
  About,
  Projects,
  Contact,
  SectionBorder,
  Skills,
  Experience,
  Coding,
  Achievements,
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
        <Coding />
        <div className="mx-8 border-t border-border lg:mx-12" />
        <Achievements />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

export default HomePage;

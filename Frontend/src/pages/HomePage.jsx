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
        <Achievements />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

export default HomePage;

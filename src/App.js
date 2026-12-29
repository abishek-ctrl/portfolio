import React from 'react';
import Opening from './components/Opening';
import Projects from './components/Projects';
import { OpenSource, Experience, Contact } from './components/More';

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Opening />
      <main id="main">
        <Projects />
        <OpenSource />
        <Experience />
      </main>
      <Contact />
    </>
  );
}

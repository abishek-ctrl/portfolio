import React from 'react';
import Opening from './components/Opening';
import Projects from './components/Projects';

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Opening />
      <main id="main">
        <Projects />
      </main>
    </>
  );
}

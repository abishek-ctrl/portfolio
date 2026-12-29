import React from 'react';
import Opening from './components/Opening';

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Opening />
      <main id="main" />
    </>
  );
}

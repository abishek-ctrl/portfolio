import React from 'react';
import { profile, openSource, experience, otherProjects } from '../data/content';

export function OpenSource() {
  return (
    <section className="block" id="open-source" aria-labelledby="oss-h">
      <div className="wrap">
        <h2 id="oss-h" className="h2">Open-source contributions</h2>
        <p className="sub">I contribute to the tools behind AI search, retrieval and model evaluation.</p>
        <ul className="oss">
          {openSource.map((r) => (
            <li key={r.name}>
              <a href={r.url}>{r.name}</a>
              <span>{r.about}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="block" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <h2 id="exp-h" className="h2">Work and education</h2>
        <ol className="jobs">
          {experience.map((j) => (
            <li key={j.company}>
              <p className="when">{j.dates}<br />{j.location}</p>
              <div>
                <h3>{j.role}, {j.company}</h3>
                <p>{j.description}</p>
              </div>
            </li>
          ))}
          <li>
            <p className="when">{profile.education.dates}<br />Bhopal</p>
            <div>
              <h3>{profile.education.degree}, {profile.education.school}</h3>
              <p>{profile.education.description}</p>
            </div>
          </li>
        </ol>
        <h2 className="h3big">More projects</h2>
        <ul className="others">
          {otherProjects.map((p) => (
            <li key={p.name}>
              <a href={p.url}>{p.name}</a>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer className="block contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h" className="h2">Say hello</h2>
        <p className="mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <ul className="links">
          {profile.links.map((l) => (
            <li key={l.name}><a href={l.url}>{l.name}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

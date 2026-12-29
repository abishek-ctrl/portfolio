import React from 'react';
import { profile, unmerge } from '../data/content';

const model = unmerge.models[0];
const mb = (n) => `${n.toLocaleString('en-US', { maximumFractionDigits: 1 })} MB`;
// Areas are true to scale: the small block is 1/ratio of the big one.
const ratio = model.original / model.unmerge;
const linear = (1 / Math.sqrt(ratio)).toFixed(5);

export default function Opening() {
  return (
    <header className="opening" id="top">
      <div className="wrap">
        <div className="bar">
          <a href="#top" className="name-link">{profile.name}</a>
          <nav aria-label="Sections">
            <ul>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#open-source">Open source</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>

        <div className="hero">
          <h1>{profile.name}</h1>
          <div className="hero-text">
            <p className="sentence">I build small tools that check, shrink and speed up machine learning models.</p>
            <p className="role">{profile.role} at {profile.company}, {profile.location}.</p>
            <p className="hero-links">
              <a href="#projects">See the projects</a>
              {profile.links.filter((l) => ['LinkedIn', 'GitHub'].includes(l.name)).map((l) => (
                <a key={l.name} href={l.url}>{l.name}</a>
              ))}
              <a href={`mailto:${profile.email}`}>Email me</a>
            </p>
          </div>

          <figure className="size">
            <div
              className="size-art"
              style={{ '--f': linear }}
              role="img"
              aria-label={`Two blocks drawn to the same scale. A fine-tuned 7B model takes ${mb(model.original)}. My file for it takes ${mb(model.unmerge)}, about one 220th of the area.`}
            >
              <div className="size-big"><span>{mb(model.original)}</span></div>
              <div className="size-small">
                <span className="size-label">{mb(model.unmerge)}</span>
                <span className="size-dot" />
              </div>
            </div>
            <figcaption>
              I store this fine-tuned model in {mb(model.unmerge)}, not {mb(model.original)}. It rebuilds exactly, given its public base model.
            </figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}

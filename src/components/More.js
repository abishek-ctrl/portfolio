import React from 'react';
import { profile, openSource, experience, otherProjects } from '../data/content';

const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function OpenSource() {
  const total = openSource.reduce((sum, r) => sum + r.prs.length, 0);
  const repos = [...openSource].sort((a, b) => b.prs.length - a.prs.length);
  return (
    <section className="block" id="open-source" aria-labelledby="oss-h">
      <div className="wrap">
        <h2 id="oss-h" className="h2">{total} merged pull requests in {openSource.length} open-source projects</h2>
        <div className="repos">
          {repos.map((r) => (
            <section key={r.repo} className="repo" aria-labelledby={`r-${r.repo}`}>
              <h3 id={`r-${r.repo}`}><a href={r.url}>{r.repo}</a> <span className="count">{r.prs.length} merged</span></h3>
              <ul>
                {r.prs.map((pr) => (
                  <li key={pr.url}>
                    <a href={pr.url}>{pr.title}</a>
                    <span className="when">{fmtDate(pr.merged)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="block" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <h2 id="exp-h" className="h2">Where I have worked</h2>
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
        </ol>
        <h2 className="h3big">Smaller projects</h2>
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
        <p className="end">{profile.education}. {profile.location}.</p>
      </div>
    </footer>
  );
}

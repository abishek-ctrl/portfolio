import React, { useState } from 'react';
import { unmerge, gradtruth, toplabel } from '../data/content';
import Game from './Game';

const mb = (n) => `${n.toLocaleString('en-US', { maximumFractionDigits: 1 })} MB`;

function Head({ p }) {
  return (
    <div className="proj-head">
      <h3 id={p.name}><a href={p.url}>{p.name}</a></h3>
      <p className="lead">{p.plain}</p>
    </div>
  );
}

function Foot({ p }) {
  return (
    <div className="proj-foot">
      <p>{p.summary}</p>
      <p className="limit"><b>Where it stops.</b> {p.limit}</p>
    </div>
  );
}

function Unmerge() {
  // The first screen already shows models[0], so start on the next one.
  const [i, setI] = useState(1);
  const m = unmerge.models[i];
  const bars = [
    { label: 'Full copy as stored on Hugging Face', v: m.original, cls: '' },
    { label: 'Smallest lossless alternative I tested', v: m.smallestRival, cls: '' },
    { label: 'unmerge file', v: m.unmerge, cls: 'hot' },
  ];
  return (
    <section className="proj" aria-labelledby="unmerge">
      <Head p={unmerge} />
      <div className="proj-viz">
        <div role="group" aria-label="Pick a merged model" className="pick">
          {unmerge.models.map((x, k) => (
            <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.name}</button>
          ))}
        </div>
        <p className="bignum" aria-live="polite">{mb(m.original)} down to <mark>{mb(m.unmerge)}</mark></p>
        <ul className="bars">
          {bars.map((b) => (
            <li key={b.label}>
              <span className="bar-label">{b.label}</span>
              <span className="track" aria-hidden="true">
                <span className={`fill ${b.cls}`} style={{ width: `max(3px, ${(b.v / m.original) * 100}%)` }} />
              </span>
              <span className="bar-val">{mb(b.v)}</span>
            </li>
          ))}
        </ul>
        <p className="note">All three bars share one scale. {unmerge.detail}</p>
      </div>
      <Foot p={unmerge} />
    </section>
  );
}

function Gradtruth() {
  const [fixed, setFixed] = useState(false);
  const g = gradtruth.leakGrid;
  const n = g.documents;
  const cells = [];
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      const leak = !fixed && c < r;
      cells.push(<span key={`${r}-${c}`} className={`cell ${leak ? 'leak' : ''} ${c > r ? 'future' : ''}`} />);
    }
  }
  const label = fixed
    ? `A ${n} by ${n} grid of documents. With use_cache=False, no document can read an earlier one.`
    : `A ${n} by ${n} grid of documents. ${g.leakingPairs} of ${g.pairs} ordered pairs leak: each document can read every earlier one.`;
  return (
    <section className="proj flip" aria-labelledby="gradtruth">
      <Head p={gradtruth} />
      <div className="proj-viz">
        <div role="group" aria-label="Choose the setup" className="pick row2">
          <button type="button" aria-pressed={!fixed} onClick={() => setFixed(false)}>Plain model call</button>
          <button type="button" aria-pressed={fixed} onClick={() => setFixed(true)}>With use_cache=False</button>
        </div>
        <div className="gridwrap">
          <div className="grid" role="img" aria-label={label} style={{ '--n': n }}>{cells}</div>
          <div className="gridside" aria-live="polite">
            <p>Each row is a document reading. Each column is a document it can see. Cells like this <span className="cell leak key" role="img" aria-label="filled square" /> mean it sees one it should not.</p>
            <p className="bignum">{fixed ? <><mark>0</mark> of {g.pairs} leak</> : <>{g.leakingPairs} of {g.pairs} leak</>}</p>
            <p>Loss on the packed batch: {fixed ? <mark>{g.lossApart}</mark> : g.lossPacked}</p>
          </div>
        </div>
        <p className="note">In {gradtruth.families.leaking} of the {gradtruth.families.tested} model families I tested, the plain call leaks. It caught {gradtruth.bugsCaught.caught} of {gradtruth.bugsCaught.total} planted bugs and flagged none of {gradtruth.healthy.total} healthy runs.</p>
      </div>
      <Foot p={gradtruth} />
    </section>
  );
}

function TimeBars({ s }) {
  return (
    <ul className="bars">
      <li>
        <span className="bar-label">toplabel, exact</span>
        <span className="track" aria-hidden="true"><span className="fill hot" style={{ width: `max(3px, ${(s.secondsExact / s.secondsEveryLabel) * 100}%)` }} /></span>
        <span className="bar-val">{s.secondsExact} s</span>
      </li>
      <li>
        <span className="bar-label">Scoring every label</span>
        <span className="track" aria-hidden="true"><span className="fill" style={{ width: '100%' }} /></span>
        <span className="bar-val">{s.secondsEveryLabel} s</span>
      </li>
    </ul>
  );
}

function Toplabel() {
  const models = [...new Set(toplabel.greedyWrong.map((r) => r.model))];
  const s = toplabel.speed;
  return (
    <section className="proj" aria-labelledby="toplabel">
      <Head p={toplabel} />
      <div className="proj-viz">
        <p className="bignum"><mark>{s.secondsExact} s</mark> a text, not {s.secondsEveryLabel} s</p>
        <h4>Time per text, {s.labels.toLocaleString('en-US')} labels</h4>
        <TimeBars s={s} />
        <h4>How often greedy missed the model’s own top label</h4>
        <div className="models">
        {models.map((model) => (
          <div key={model} className="modelblock">
            <p className="model">{model}</p>
            <ul className="bars">
              {toplabel.greedyWrong.filter((r) => r.model === model).map((r) => (
                <li key={r.task}>
                  <span className="bar-label">{r.task}, {r.labels.toLocaleString('en-US')} labels</span>
                  <span className="track" aria-hidden="true"><span className="fill" style={{ width: `${r.wrong}%` }} /></span>
                  <span className="bar-val">{r.wrong}% of texts</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </div>
      </div>
      <Foot p={toplabel} />
      <div className="proj-wide"><Game /></div>
    </section>
  );
}

export default function Projects() {
  return (
    <section className="block" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <h2 id="projects-h" className="h2">Three tools I built</h2>
        <Unmerge />
        <Gradtruth />
        <Toplabel />
      </div>
    </section>
  );
}

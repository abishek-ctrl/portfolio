import React, { useState, useEffect, useRef } from 'react';
import { profile, labelTree } from '../data/content';
import { greedyPath, bestPath, pathProbability, samePath, percent, sumText } from '../lib/tree';

const greedy = greedyPath(labelTree);
const best = bestPath(labelTree);

const longest = (word) => Math.max(...word.split(' ').map((x) => x.length));
const phrase = (path) => path.map((n) => n.word).join(' ');

// Word size follows probability, softened a little so small words stay readable.
const sizeFor = (p) => (31 * Math.pow(p, 0.7)).toFixed(2);

function Word({ node, state, onPick, lit, pop }) {
  const cls = ['word', state.dim ? 'dim' : '', lit ? 'winner' : '', pop ? 'pop' : ''].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={cls}
      style={{ '--k': sizeFor(node.p), '--len': longest(node.word) }}
      aria-pressed={state.chosen}
      aria-label={`${node.word}, ${percent(node.p)}`}
      onClick={onPick}
    >
      <span className="t">{node.word}</span>
      <span className="pct" aria-hidden="true">{percent(node.p)}</span>
    </button>
  );
}

function Verdict({ picked, onReset, vref }) {
  const pickedP = pathProbability(picked);
  const foundBest = samePath(picked, best);
  const pickedGreedy = samePath(picked, greedy);
  let heading;
  let body;
  if (foundBest) {
    heading = <>You found it: <mark>{phrase(best)}</mark>.</>;
    body = (
      <>
        <p>It is the model’s top answer: <span className="sum">{sumText(best)}</span>.</p>
        <p>
          Picking the likeliest step each time would have given you {phrase(greedy)}, at{' '}
          <span className="sum">{sumText(greedy)}</span>. At the first step {greedy[0].word} ({percent(greedy[0].p)})
          beats {best[0].word} ({percent(best[0].p)}), so greedy never looks under {best[0].word}.
        </p>
      </>
    );
  } else if (pickedGreedy) {
    heading = <>Greedy ends on {phrase(greedy)}, and that is wrong.</>;
    body = (
      <>
        <p>You took the likeliest step each time: <span className="sum">{sumText(greedy)}</span>.</p>
        <p>
          The model’s real top answer is <mark>{phrase(best)}</mark>, at <span className="sum">{sumText(best)}</span>.
          {' '}{greedy[0].word} won the first step, but {best[0].word} has the stronger finish.
        </p>
      </>
    );
  } else {
    heading = <>You picked {phrase(picked)}, at {percent(pickedP)}.</>;
    body = (
      <>
        <p>That is <span className="sum">{sumText(picked)}</span>. The model’s top answer is <mark>{phrase(best)}</mark>: <span className="sum">{sumText(best)}</span>.</p>
        <p>Always taking the likeliest step gives {phrase(greedy)}, at <span className="sum">{sumText(greedy)}</span>.</p>
      </>
    );
  }
  return (
    <div className="verdict" ref={vref}>
      <h2>{heading}</h2>
      {body}
      <button type="button" className="btn" onClick={onReset}>Play again</button>
    </div>
  );
}

export default function Opening() {
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);
  const picked = first && second ? [first, second] : null;
  const treeRef = useRef(null);
  const rowRef = useRef(null);
  const verdictRef = useRef(null);
  const resetNext = useRef(false);

  const reset = () => { resetNext.current = true; setFirst(null); setSecond(null); };
  const pickFirst = (n) => { setFirst(n); setSecond(null); };

  // After a pick, bring the new row or the verdict into view, only if it is off screen.
  useEffect(() => {
    if (resetNext.current) {
      resetNext.current = false;
      const w = treeRef.current && treeRef.current.querySelector('.word');
      if (w) w.focus();
      return;
    }
    const el = picked ? verdictRef.current : first ? rowRef.current : null;
    if (!el) return undefined;
    const bringIntoView = () => {
      const r = el.getBoundingClientRect();
      if (r.top >= 0 && r.bottom <= window.innerHeight) return;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const room = window.innerHeight - 16;
      const top = r.height > room || r.top < 0
        ? window.scrollY + r.top - 16
        : window.scrollY + r.bottom - room;
      window.scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
    };
    const t1 = window.requestAnimationFrame(bringIntoView);
    // The browser may also scroll to the focused word; check again once that has settled.
    const t2 = window.setTimeout(bringIntoView, 400);
    return () => { window.cancelAnimationFrame(t1); window.clearTimeout(t2); };
  }, [first, second]); // eslint-disable-line react-hooks/exhaustive-deps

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

        <div className="intro">
          <h1>{profile.name} builds small, measured tools for machine learning.</h1>
          <p className="role">{profile.role} at {profile.company}, {profile.location}.</p>
        </div>

        <p className="ask">
          A language model reads <q>{labelTree.message}</q> and picks a label one word at a time.
          Which label does it rank first? Pick a word, then pick again.
        </p>

        <div className="stage">
          <div className="tree" ref={treeRef}>
            <p className="row-lead" id="tree-lead">
              The bigger the word, the likelier the step. These numbers are a simplified example I made up, not output from a real model.{' '}
              <a href="#toplabel">toplabel</a> runs this search on real models.
            </p>
            <div className="row" role="group" aria-labelledby="tree-lead">
              {labelTree.children.map((n) => (
                <Word
                  key={n.word}
                  node={n}
                  state={{ chosen: first === n, dim: first && first !== n }}
                  lit={!!picked && n === best[0]}
                  onPick={() => pickFirst(n)}
                />
              ))}
            </div>
            {first && (
              <div className="row" role="group" aria-label={`After ${first.word}`} key={first.word} ref={rowRef}>
                {first.children.map((n) => (
                  <Word
                    key={n.word}
                    node={n}
                    pop
                    state={{ chosen: second === n, dim: second && second !== n }}
                    lit={!!picked && first === best[0] && n === best[1]}
                    onPick={() => setSecond(n)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="side">
            <div className="slot" aria-live="polite">
              {!first && <p className="hint">Start with the word you think the model puts first.</p>}
              {first && !second && <p className="hint">Now pick the word that follows {first.word}.</p>}
              {picked && <Verdict picked={picked} onReset={reset} vref={verdictRef} />}
            </div>
            {picked && first !== best[0] && (
              <div className="ghost">
                <p className="row-lead">Under {best[0].word}, the real winner:</p>
                <div className="row">
                  <span className="word static winner" style={{ '--k': sizeFor(best[1].p), '--len': longest(best[1].word) }}>
                    <span className="t">{best[1].word}</span>
                    <span className="pct">{percent(best[1].p)}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

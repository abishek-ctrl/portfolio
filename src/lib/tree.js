// Pure helpers for the label tree. A path is an array of nodes from the top down.
// `p` on a node is the chance of that step given the step above it.

export function pathProbability(path) {
  return path.reduce((total, node) => total * node.p, 1);
}

// Takes the likeliest step at every level.
export function greedyPath(tree) {
  const path = [];
  let level = tree.children;
  while (level && level.length > 0) {
    const best = level.reduce((a, b) => (b.p > a.p ? b : a));
    path.push(best);
    level = best.children;
  }
  return path;
}

// Every root-to-leaf path, in tree order.
export function allPaths(tree) {
  const out = [];
  const walk = (nodes, trail) => {
    nodes.forEach((node) => {
      const next = [...trail, node];
      if (node.children && node.children.length > 0) walk(node.children, next);
      else out.push(next);
    });
  };
  walk(tree.children || [], []);
  return out;
}

// The full path with the highest probability.
export function bestPath(tree) {
  return allPaths(tree).reduce((a, b) => (pathProbability(b) > pathProbability(a) ? b : a));
}

export function samePath(a, b) {
  return a.length === b.length && a.every((node, i) => node === b[i]);
}

export function percent(x) {
  const v = Math.round(x * 1000) / 10;
  return `${v}%`;
}

// "0.55 × 0.40 = 22%"
export function sumText(path) {
  const parts = path.map((n) => n.p.toFixed(2)).join(' × ');
  return `${parts} = ${percent(pathProbability(path))}`;
}

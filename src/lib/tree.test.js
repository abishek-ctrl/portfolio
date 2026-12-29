import { labelTree } from '../data/content';
import { greedyPath, bestPath, pathProbability, allPaths, samePath, percent, sumText } from './tree';

const words = (path) => path.map((n) => n.word).join(' ');

test('greedy takes the likeliest step each time and ends on card lost', () => {
  const g = greedyPath(labelTree);
  expect(words(g)).toBe('card lost');
  expect(pathProbability(g)).toBeCloseTo(0.22, 10);
});

test('the best full path is delivery late', () => {
  const b = bestPath(labelTree);
  expect(words(b)).toBe('delivery late');
  expect(pathProbability(b)).toBeCloseTo(0.315, 10);
});

test('greedy and best are different paths, and best beats greedy', () => {
  const g = greedyPath(labelTree);
  const b = bestPath(labelTree);
  expect(samePath(g, b)).toBe(false);
  expect(pathProbability(b)).toBeGreaterThan(pathProbability(g));
});

test('allPaths lists every leaf and no path beats the best', () => {
  const paths = allPaths(labelTree);
  expect(paths).toHaveLength(7);
  const top = pathProbability(bestPath(labelTree));
  paths.forEach((p) => expect(pathProbability(p)).toBeLessThanOrEqual(top + 1e-12));
});

test('formatting', () => {
  expect(percent(0.315)).toBe('31.5%');
  expect(percent(0.22)).toBe('22%');
  expect(sumText(bestPath(labelTree))).toBe('0.35 × 0.90 = 31.5%');
});

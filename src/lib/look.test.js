import fs from 'fs';
import path from 'path';

const html = fs.readFileSync(path.join(process.cwd(), 'public/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const look = () => document.documentElement.getAttribute('data-look');
const at = (h, m = 0) => new Date(2026, 5, 15, h, m);

beforeEach(() => {
  jest.useFakeTimers('modern');
  window.history.replaceState({}, '', '/');
  document.head.innerHTML = '<meta name="theme-color" content="" />';
});
afterEach(() => jest.useRealTimers());

const run = () => new Function(script)(); // eslint-disable-line no-new-func

test.each([
  [at(0), 'night'], [at(6, 59), 'night'], [at(7), 'day'], [at(12), 'day'],
  [at(18, 59), 'day'], [at(19), 'night'], [at(23), 'night'],
])('at %s the page is %s', (time, expected) => {
  jest.setSystemTime(time);
  run();
  expect(look()).toBe(expected);
});

test('a page left open changes when evening comes', () => {
  jest.setSystemTime(at(18, 59));
  run();
  expect(look()).toBe('day');
  jest.advanceTimersByTime(2 * 60000);
  expect(look()).toBe('night');
});

test('?look=day previews the day look at night', () => {
  jest.setSystemTime(at(23));
  window.history.replaceState({}, '', '/?look=day');
  run();
  expect(look()).toBe('day');
});

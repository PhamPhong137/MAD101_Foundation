import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { createServer } from 'vite';

const numbers = [1, 2, 3, 4, 5, 7, 9, 10];
const chapters = numbers.map(n => {
  const filename = `src/data/chapters/chapter${n}.ts`;
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const context = { exports: {} };
  vm.runInNewContext(compiled, context, { filename });
  return JSON.parse(JSON.stringify(context.exports[`chapter${n}`]));
});
const chapter = n => chapters.find(ch => ch.number === n);
const topic = (n, id) => chapter(n).topics.find(t => t.id === id);
const ids = new Set();
let topicCount = 0, questionCount = 0, imageCount = 0;
function unique(id) { assert(!ids.has(id), `Duplicate ID: ${id}`); ids.add(id); }
for (const ch of chapters) {
  unique(ch.id);
  for (const t of ch.topics) {
    unique(t.id); topicCount++;
    for (const block of t.content) {
      assert(block.content, `${t.id}: empty content`);
      if (block.type === 'table') {
        assert(block.content.headers.length > 0);
        for (const row of block.content.rows) assert.equal(row.length, block.content.headers.length, `${t.id}: table width`);
      }
      if (block.type === 'image') {
        imageCount++;
        assert(block.imageSrc.startsWith('/images/'));
        const local = path.join('public', block.imageSrc);
        assert(fs.existsSync(local), `Missing image: ${local}`);
        assert(typeof block.content === 'string' && block.content.trim(), 'Missing caption');
        if (local.endsWith('.svg')) {
          const svg = fs.readFileSync(local, 'utf8');
          assert(svg.includes('<title') && svg.includes('<desc'), `${local}: missing accessible description`);
        }
      }
    }
  }
  for (const q of ch.quiz ?? []) {
    unique(q.id); questionCount++;
    assert(q.question.trim() && q.questionVi.trim() && q.explanation.trim(), q.id);
    assert.equal(typeof q.answer, 'boolean');
  }
}

// A truth table must enumerate every assignment exactly once and apply the operators correctly.
const truth = topic(1, '1.1-propositional-logic').content.find(b => b.type === 'table' && b.content.headers.length === 8).content.rows;
assert.equal(truth.length, 4);
assert.equal(new Set(truth.map(row => row.slice(0, 2).join(''))).size, 4);
for (const row of truth) {
  const p = row[0] === 'T', q = row[1] === 'T';
  assert.deepEqual(row.map(v => v === 'T'), [p, q, !p, p && q, p || q, p !== q, !p || q, p === q]);
}

// Independently enumerate small counting problems instead of trusting a formula alone.
const choose = (n, r) => {
  let result = 1;
  for (let i = 1; i <= r; i++) result = result * (n - i + 1) / i;
  return result;
};
for (let N = 0; N <= 12; N++) {
  let nonnegative = 0, positive = 0;
  for (let a = 0; a <= N; a++) for (let b = 0; b <= N - a; b++) {
    const c = N - a - b;
    nonnegative++;
    if (a > 0 && b > 0 && c > 0) positive++;
  }
  assert.equal(nonnegative, choose(N + 2, 2));
  assert.equal(positive, N >= 3 ? choose(N - 1, 2) : 0);
}
let polynomial = [1];
for (let i = 0; i < 5; i++) {
  const next = Array(polynomial.length + 1).fill(0);
  polynomial.forEach((value, power) => { next[power] += 2 * value; next[power + 1] += value; });
  polynomial = next;
}
assert.equal(polynomial[3], 40);
for (let n = 1; n <= 500; n++) {
  const k = Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2);
  assert(k * (k - 1) / 2 < n && n <= k * (k + 1) / 2);
}

// Check both initial conditions and recurrence for distinct roots, a repeated root and a forcing term.
for (const [initial, recur, closed] of [
  [[2, 5], (prev, prev2) => 3 * prev - 2 * prev2, n => 3 * 2 ** n - 1],
  [[1, 4], (prev, prev2) => 4 * prev - 4 * prev2, n => (1 + n) * 2 ** n],
  [[1], prev => 2 * prev + 3, n => 4 * 2 ** n - 3],
]) {
  const values = [...initial];
  for (let n = initial.length; n <= 12; n++) values.push(recur(values[n - 1], values[n - 2]));
  values.forEach((value, n) => assert.equal(value, closed(n)));
}

// Check worked graph witnesses: degree sequence and the Euler/Hamilton walks use valid edges.
const degreeEdges = ['AB', 'AC', 'AD', 'BC', 'BD', 'CE'];
assert.deepEqual('ABCDE'.split('').map(v => degreeEdges.filter(edge => edge.includes(v)).length), [3, 3, 3, 2, 1]);
const graphEdges = ['AB', 'AC', 'BC', 'BD', 'CD'];
const edgeKey = (a, b) => [a, b].sort().join('');
const euler = ['B', 'A', 'C', 'B', 'D', 'C'];
assert.deepEqual(euler.slice(1).map((v, i) => edgeKey(euler[i], v)).sort(), [...graphEdges].sort());
const hamilton = ['A', 'B', 'D', 'C', 'A'];
assert.equal(new Set(hamilton.slice(0, -1)).size, 4);
hamilton.slice(1).forEach((v, i) => assert(graphEdges.includes(edgeKey(hamilton[i], v))));
assert.equal(4 - 6 + 4, 2); // K4: vertices - edges + faces, including the exterior.
const prefixCodes = ['000', '001', '100', '101', '01', '11'];
for (const a of prefixCodes) for (const b of prefixCodes) if (a !== b) assert(!b.startsWith(a));
assert(Math.abs([.08, .10, .12, .15, .20, .35].reduce((sum, freq, i) => sum + freq * prefixCodes[i].length, 0) - 2.45) < 1e-12);

// Render all lesson blocks and routes. This catches both bad block shapes and lost mathematical bars.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { default: Renderer } = await server.ssrLoadModule('/src/components/ContentRenderer.tsx');
  const { default: Detail } = await server.ssrLoadModule('/src/pages/ChapterDetail.tsx');
  for (const ch of chapters) {
    for (const t of ch.topics) assert(renderToStaticMarkup(React.createElement(Renderer, { content: t.content })).length > 0);
    const html = renderToStaticMarkup(React.createElement(MemoryRouter, { initialEntries: [`/chapter/${ch.id}`] },
      React.createElement(Routes, null, React.createElement(Route, { path: '/chapter/:chapterId', element: React.createElement(Detail) }))));
    assert.equal((html.match(/lang="vi"/g) ?? []).length, ch.quiz.length);
    assert.equal((html.match(/lang="en"/g) ?? []).length, ch.quiz.length + 1);
  }
  for (const type of ['theorem', 'formula', 'note', 'example']) {
    const html = renderToStaticMarkup(React.createElement(Renderer, { content: [{ type, content: '|A| = |B|' }] }));
    assert(html.includes('|A| = |B|'), `${type}: mathematical bars were split`);
  }
} finally { await server.close(); }
console.log(`PASS: ${chapters.length} chapters, ${topicCount} topics, ${questionCount} bilingual questions, ${imageCount} images; structural, mathematical and rendering checks.`);

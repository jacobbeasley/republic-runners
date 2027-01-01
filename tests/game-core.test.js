import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GAME_CONFIG } from "../src/config.js";
import { LEVELS, LEVEL_LESSONS, generateCivicsQuestion } from "../src/data/civics-levels.js";
import { generateLevelMaze, findPath } from "../src/maze-gen.js";
import { createProfile, loadState, setResumeScene, addHallOfFameEntry, STORAGE_KEY } from "../src/storage.js";

function makeMemStorage() {
  const map = new Map();
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) };
}

test("same-origin isolation guard: unique storageKey, cachePrefix, and manifest id", () => {
  assert.equal(GAME_CONFIG.storageKey, "rpr_game_state_v1");
  assert.equal(STORAGE_KEY, "rpr_game_state_v1");
  assert.equal(GAME_CONFIG.cachePrefix, "rpr-pwa-");
  const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.webmanifest"), "utf8"));
  assert.equal(manifest.id, "/republic-runners/");
  const sw = fs.readFileSync(path.resolve("sw.js"), "utf8");
  assert.ok(sw.includes('const CACHE_PREFIX = "rpr-pwa-"'));
});

test("all 7 Republic Runners worlds have valid mazes, sprites, 10+ quips, hints, and valid questions", () => {
  assert.equal(LEVELS.length, 7);
  for (const lvl of LEVELS) {
    const maze = generateLevelMaze(lvl, 5055);
    const p = findPath(maze.grid, maze.w, maze.h, maze.start.x, maze.start.y, maze.exit.x, maze.exit.y);
    assert.ok(p && p.length > 0);
    for (const m of [...lvl.monsters, lvl.boss]) {
      assert.ok(m.quips.length >= 10);
      assert.ok(m.defeatQuips.length >= 4);
      assert.ok(fs.existsSync(path.resolve(m.sprite)));
    }
    for (let i = 0; i < 6; i++) {
      const q = generateCivicsQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.hint);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length);
    }
  }
});

test("each of the 7 Republic Runners worlds has 14 unique questions and inline SVG visuals", () => {
  const uniqueSvgs = new Set();
  let totalUnique = 0;
  for (const lvl of LEVELS) {
    const prompts = new Set();
    let svgCount = 0;
    for (let i = 0; i < 28; i++) {
      const q = generateCivicsQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.hint);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length);
      prompts.add(q.prompt);
      if (q.svg) {
        assert.ok(q.svg.includes("<svg") && q.svg.includes("</svg>"), `Invalid SVG in ${lvl.id}`);
        svgCount++;
        uniqueSvgs.add(q.svg);
      }
    }
    assert.equal(prompts.size, 14, `${lvl.id} should have 14 unique questions, got ${prompts.size}`);
    assert.ok(svgCount >= 1, `${lvl.id} should have at least 1 SVG visual question`);
    totalUnique += prompts.size;
  }
  assert.equal(totalUnique, 98);
  assert.ok(uniqueSvgs.size >= 8, `Expected 8+ distinct inline SVGs, got ${uniqueSvgs.size}`);
});

test("profile & Hall of Fame storage", () => {
  const mem = makeMemStorage();
  const { profile } = createProfile("Tesca", "tesca", mem, 333);
  setResumeScene({ screen: "maze", profileId: profile.id, levelId: "constitution" }, mem);
  assert.equal(loadState(mem).resumeScene.screen, "maze");
  addHallOfFameEntry({ name: "Tesca", heroId: "tesca", stars: 29, levelReached: 7, levelName: "Citizen Boss Finale", outcome: "victory" }, mem);
  assert.equal(loadState(mem).hallOfFame[0].stars, 29);
});

test("every Republic Runners world has 3-5 read-aloud pre-map lesson slides", () => {
  for (const lvl of LEVELS) {
    const slides = LEVEL_LESSONS[lvl.id];
    assert.ok(Array.isArray(slides), `Missing lesson slides for ${lvl.id}`);
    assert.ok(slides.length >= 3 && slides.length <= 5, `${lvl.id} should have 3-5 slides, got ${slides.length}`);
    for (const s of slides) {
      assert.ok(s.icon && s.title && Array.isArray(s.bullets) && s.bullets.length >= 2 && s.spoken, `Invalid slide in ${lvl.id}`);
    }
  }
});

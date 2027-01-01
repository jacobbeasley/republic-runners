import { getLevel, generateCivicsQuestion } from "../data/civics-levels.js";
import { getHero } from "../data/heroes.js";
import { gameAudio } from "../audio.js";
import { gameTts } from "../tts.js";
import { drawHeroSprite, drawMonsterSprite, drawStarIcon } from "../sprites.js";
import { updateProfile, MAX_HEARTS } from "../storage.js";
import { launchFlyingStar, launchConfettiShower } from "../effects.js";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderCivicsChaseScreen(rootEl, ctx, levelId, monsterObj, openingQuip) {
  const profile = ctx.getActiveProfile();
  if (!profile) { ctx.goHome(); return () => {}; }
  const level = getLevel(levelId);
  const hero = getHero(profile.heroId);
  const tpl = monsterObj.template;

  gameAudio.playBgm(monsterObj.isBoss ? "./assets/music/boss.mp3" : "./assets/music/chase.mp3");

  const needed = level.questionsNeeded || 5;
  let solved = 0, errors = 0, streak = 0, startedAt = Date.now(), finished = false, caughtState = false, rafId = null;
  const WRONG_ANSWER_PENALTY_PCT = 10;
  let targetPenaltyPct = 0, displayPenaltyPct = 0, lungeUntil = 0, lastFrameTs = 0;
  let currentQ = generateCivicsQuestion(level.id);

  function getPaceSec() {
    return (level.paceSec || 38) * (ctx.getState().settings.friendlyPace === true ? 2.4 : 1.35);
  }

  function getRace() {
    const runnerPct = Math.min(100, (solved / needed) * 100);
    const elapsed = (Date.now() - startedAt) / 1000;
    const rawChaser = (elapsed / getPaceSec()) * 100 - 28 + displayPenaltyPct;
    const chaserPct = Math.min(100, Math.max(0, rawChaser));
    const caught = !finished && (elapsed > 8 || displayPenaltyPct > 0) && rawChaser >= runnerPct && runnerPct < 100;
    return { runnerPct, rawChaser, chaserPct, caught: caughtState || caught };
  }

  function buildHtml() {
    const state = ctx.getState();
    const prof = ctx.getActiveProfile();
    rootEl.innerHTML = `
      <div class="hud-bar">
        <div class="hud-group"><span class="hud-title">${monsterObj.isBoss ? "👑" : "🏛️"} ${esc(monsterObj.name.toUpperCase())}</span></div>
        <div class="hud-group">
          <span class="hud-pill" id="hudStep">0 / ${needed}</span>
          <span class="hud-pill" id="hudCombo" style="background:#fef3c7;color:#92400e;">×1</span>
          <span class="hud-pill hud-hearts-pill" id="hudHearts">${"❤️".repeat(Math.max(0, prof.hearts ?? MAX_HEARTS)) || "💔"}</span>
          <span class="hud-pill hud-star-pill" id="hudStarCounter">★ ${prof.totalStars}</span>
          <button type="button" class="btn btn-icon" id="btnVoice" title="Toggle Voice Read-Aloud">${state.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF"}</button>
          <button type="button" class="btn btn-icon" id="btnSfx">${state.settings.sfxMuted ? "🔇" : "🔊"}</button>
          <button type="button" class="btn btn-icon" id="btnBgm">${state.settings.bgmEnabled ? "🎵ON" : "🎵OFF"}</button>
        </div>
      </div>

      <div class="pixel-panel chase-arena-wrap">
        <canvas id="chaseCanvas" class="chase-canvas" width="840" height="150"></canvas>
      </div>

      <div class="pixel-panel" style="padding:14px;text-align:center;margin-bottom:10px;">
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span id="qPrompt" style="font-family:var(--font-mono);font-size:clamp(14px,2.5vw,18px);font-weight:900;max-width:650px;line-height:1.45;"></span>
          <button type="button" class="btn btn-gold btn-sm" id="btnReadAloud">🔊 Read Aloud</button>
          <button type="button" class="btn btn-sm" id="btnHintScroll">💡 Hint Scroll</button>
        </div>
        <div id="qVisual" style="margin:6px 0 10px;"></div>
        <div id="qHintBox" hidden class="pixel-panel-soft" style="padding:8px 12px;margin:0 auto 10px;max-width:560px;font-size:13px;color:var(--teal-dark);font-weight:800;"></div>
        <div id="qChoices" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;max-width:640px;margin:0 auto;"></div>
      </div>
    `;
  }

  buildHtml();
  const canvas = rootEl.querySelector("#chaseCanvas"), gctx = canvas.getContext("2d");
  const hudStep = rootEl.querySelector("#hudStep"), hudCombo = rootEl.querySelector("#hudCombo");
  const hudHearts = rootEl.querySelector("#hudHearts"), hudStarCounter = rootEl.querySelector("#hudStarCounter");
  const qPrompt = rootEl.querySelector("#qPrompt"), qVisual = rootEl.querySelector("#qVisual");
  const qHintBox = rootEl.querySelector("#qHintBox"), qChoices = rootEl.querySelector("#qChoices");

  function renderQuestion() {
    hudStep.textContent = `${solved} / ${needed}`;
    hudCombo.textContent = streak >= 4 ? "🔥 ×5" : streak >= 2 ? `⚡ ×${streak}` : "×1";
    qPrompt.textContent = currentQ.prompt;
    qVisual.innerHTML = currentQ.svg || "";
    qHintBox.hidden = true;
    qHintBox.textContent = `💡 ${currentQ.hint}`;
    qChoices.innerHTML = currentQ.choices
      .map((ch) => `<button type="button" class="btn btn-gold" data-choice="${esc(ch)}" style="font-size:14px;padding:12px 10px;justify-content:center;font-weight:900;text-align:center;">${esc(ch)}</button>`)
      .join("");
    qChoices.querySelectorAll("[data-choice]").forEach((btn) => btn.addEventListener("click", () => handleChoice(btn.dataset.choice, btn)));
    gameTts.speak(currentQ.spoken || currentQ.prompt);
  }

  function handleChoice(val, btnEl) {
    if (finished) return;
    if (val === currentQ.answer) {
      solved++; streak++;
      gameAudio.playKeyHit(streak);
      if (solved >= needed) handleWin();
      else { currentQ = generateCivicsQuestion(level.id); renderQuestion(); }
    } else {
      errors++; targetPenaltyPct += WRONG_ANSWER_PENALTY_PCT; lungeUntil = performance.now() + 450; streak = 0;
      gameAudio.playKeyMiss();
      qHintBox.hidden = false;
      if (btnEl) { btnEl.style.background = "var(--coral)"; btnEl.style.color = "#fff"; setTimeout(() => { btnEl.style.background = ""; btnEl.style.color = ""; }, 320); }
    }
  }

  rootEl.querySelector("#btnVoice")?.addEventListener("click", (e) => { const st = ctx.toggleVoice(); e.currentTarget.textContent = st.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF"; });
  rootEl.querySelector("#btnReadAloud")?.addEventListener("click", () => { gameAudio.playClick(); gameTts.speak(currentQ.spoken || currentQ.prompt, { force: true }); });
  rootEl.querySelector("#btnHintScroll")?.addEventListener("click", () => { gameAudio.playClick(); qHintBox.hidden = !qHintBox.hidden; });
  rootEl.querySelector("#btnSfx")?.addEventListener("click", (e) => { const st = ctx.toggleSfx(); e.currentTarget.textContent = st.settings.sfxMuted ? "🔇" : "🔊"; });
  rootEl.querySelector("#btnBgm")?.addEventListener("click", (e) => { const st = ctx.toggleBgm(monsterObj.isBoss ? "./assets/music/boss.mp3" : "./assets/music/chase.mp3"); e.currentTarget.textContent = st.settings.bgmEnabled ? "🎵ON" : "🎵OFF"; });

  function handleWin() {
    finished = true;
    gameAudio.playEscapeFanfare();
    launchConfettiShower(40);
    const rewardStars = monsterObj.isBoss ? 2 : 1;
    const acc = Math.round((solved / Math.max(1, solved + errors)) * 100);
    let newTotal = profile.totalStars;
    updateProfile(profile.id, (p) => {
      const lv = p.levels[level.id];
      if (!lv.clearedMonsterIds.includes(monsterObj.uid)) { lv.clearedMonsterIds.push(monsterObj.uid); lv.monsterStars = (lv.monsterStars || 0) + rewardStars; }
      lv.bestAcc = Math.max(lv.bestAcc || 0, acc);
      newTotal = p.totalStars + rewardStars;
    });
    ctx.refreshState();
    const cr = canvas.getBoundingClientRect(), sr = hudStarCounter.getBoundingClientRect();
    for (let i = 0; i < rewardStars; i++) setTimeout(() => launchFlyingStar(cr.left + cr.width * 0.8, cr.top + cr.height * 0.5, sr.left + sr.width / 2, sr.top + sr.height / 2, () => { hudStarCounter.textContent = `★ ${ctx.getActiveProfile()?.totalStars ?? newTotal}`; }), i * 180);
    const defeatQuip = tpl.defeatQuips[Math.floor(Math.random() * tpl.defeatQuips.length)];
    gameTts.speak(`Motion passed! ${defeatQuip}`);
    const modalRoot = document.getElementById("modalRoot");
    modalRoot.innerHTML = `
      <div class="modal-backdrop"><div class="modal-card" style="text-align:center;">
        <h2 style="font-family:var(--font-mono);color:var(--teal-dark);margin:0 0 6px;">★ MOTION PASSED! ★</h2>
        <p style="font-size:13.5px;color:var(--ink-muted);margin:0 0 10px;"><strong>${esc(monsterObj.name)}:</strong> "${esc(defeatQuip)}"</p>
        <div class="pixel-panel-soft" style="padding:10px;font-family:var(--font-mono);font-size:14px;font-weight:900;margin-bottom:12px;">ACCURACY: ${acc}% · +${rewardStars} ★ STAR${rewardStars > 1 ? "S" : ""}!</div>
        <div class="modal-actions" style="justify-content:center;"><button type="button" class="btn btn-primary" id="btnBackToMaze" style="font-size:15px;">▶ BACK TO MAZE</button></div>
      </div></div>
    `;
    const backBtn = modalRoot.querySelector("#btnBackToMaze");
    backBtn?.addEventListener("click", () => { gameAudio.playClick(); modalRoot.innerHTML = ""; ctx.goMaze(level.id); });
    setTimeout(() => backBtn?.focus(), 40);
  }

  function handleCaught() {
    finished = true; caughtState = true; gameAudio.playCaught();
    let rem = 0;
    updateProfile(profile.id, (p) => { p.hearts = Math.max(0, (p.hearts ?? MAX_HEARTS) - 1); rem = p.hearts; });
    ctx.refreshState();
    hudHearts.textContent = "❤️".repeat(rem) || "💔";
    const gag = `${monsterObj.name} read a 400-page hamburger bill out loud!`;
    gameTts.speak(`Filibuster catch! ${gag}`);
    const modalRoot = document.getElementById("modalRoot");
    modalRoot.innerHTML = `
      <div class="modal-backdrop"><div class="modal-card" style="text-align:center;">
        <h2 style="font-family:var(--font-mono);color:var(--coral);margin:0 0 6px;">🏛️ FILIBUSTER CATCH! 🏛️</h2>
        <p style="font-size:13.5px;color:var(--ink-muted);margin:0 0 10px;">${esc(gag)}</p>
        <div class="pixel-panel-soft" style="padding:10px;font-family:var(--font-mono);font-size:14px;font-weight:900;margin-bottom:12px;">HEARTS LEFT: ${"❤️".repeat(rem) || "💔 NONE"}</div>
        <div class="modal-actions" style="justify-content:center;">
          ${rem > 0 ? `<button type="button" class="btn btn-primary" id="btnRetryChase">🔄 TRY AGAIN!</button><button type="button" class="btn" id="btnFleeMaze">🗺 Back to Maze</button>` : `<button type="button" class="btn btn-gold" id="btnEnterHof">🏆 ENTER HALL OF FAME</button>`}
        </div>
      </div></div>
    `;
    const retryBtn = modalRoot.querySelector("#btnRetryChase");
    const hofBtn = modalRoot.querySelector("#btnEnterHof");
    retryBtn?.addEventListener("click", () => { modalRoot.innerHTML = ""; ctx.goChase(level.id, monsterObj, openingQuip); });
    modalRoot.querySelector("#btnFleeMaze")?.addEventListener("click", () => { modalRoot.innerHTML = ""; ctx.goMaze(level.id); });
    hofBtn?.addEventListener("click", () => { modalRoot.innerHTML = ""; ctx.openHallOfFameEntryModal("caught", level); });
    setTimeout(() => (retryBtn || hofBtn)?.focus(), 40);
  }

  function drawArena(ts) {
    const t = ts / 1000;
    const dt = lastFrameTs ? Math.min(0.1, (ts - lastFrameTs) / 1000) : 0.016;
    lastFrameTs = ts;
    if (displayPenaltyPct < targetPenaltyPct) {
      displayPenaltyPct = Math.min(targetPenaltyPct, displayPenaltyPct + dt * 32);
    }
    const race = getRace();
    if (!finished && race.caught) handleCaught();
    const W = canvas.width, H = canvas.height, groundY = H - 30;
    gctx.fillStyle = level.palette.floorA; gctx.fillRect(0, 0, W, groundY);
    const scroll = (t * 85) % 48; gctx.fillStyle = level.palette.floorB;
    for (let x = -48; x < W + 48; x += 48) gctx.fillRect(x - scroll, 0, 22, groundY);
    gctx.fillStyle = level.palette.wallTop; gctx.fillRect(0, groundY, W, H - groundY);
    gctx.fillStyle = level.palette.wallStroke; gctx.fillRect(0, groundY, W, 3);
    const finishX = W - 76;
    gctx.fillStyle = "#1b2a4a"; gctx.fillRect(finishX, groundY - 76, 5, 76);
    gctx.fillStyle = "#ffd94a"; gctx.fillRect(finishX + 5, groundY - 76, 34, 24);
    drawStarIcon(gctx, finishX + 22, groundY - 64, 9);
    const startX = 185;
    const heroX = startX + (finishX - startX - 24) * (race.runnerPct / 100);
    const gap = Math.max(0, race.runnerPct - race.rawChaser);
    const chaserX = Math.max(46, heroX - Math.max(22, gap * 3.8 + 26));
    if (performance.now() < lungeUntil) {
      gctx.fillStyle = "#ef4444";
      for (let i = 0; i < 3; i++) gctx.fillRect(chaserX - 54 - i * 8, groundY - 44 + i * 12, 22, 4);
    }
    drawMonsterSprite(gctx, tpl, chaserX, groundY + 4, monsterObj.isBoss ? 74 : 64, { time: t, chasing: true });
    drawHeroSprite(gctx, hero, heroX, groundY + 4, 66, { time: t, mode: finished && !caughtState ? "cheer" : "run", dir: "right" });
    rafId = requestAnimationFrame(drawArena);
  }

  renderQuestion();
  rafId = requestAnimationFrame(drawArena);
  return () => { if (rafId) cancelAnimationFrame(rafId); };
}

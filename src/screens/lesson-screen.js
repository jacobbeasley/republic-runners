import { getLevel, LEVEL_LESSONS } from "../data/civics-levels.js";
import { getHero } from "../data/heroes.js";
import { gameAudio } from "../audio.js";
import { gameTts } from "../tts.js";
import { updateProfile } from "../storage.js";
import { assetUrl } from "../sprites.js";

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * 3-4 Slide Read-Aloud Civics & History Briefing shown before each Republic Runners map.
 */
export function renderLessonScreen(rootEl, ctx, levelId) {
  const profile = ctx.getActiveProfile();
  if (!profile) { ctx.goHome(); return () => {}; }
  const level = getLevel(levelId);
  const hero = getHero(profile.heroId);
  const slides = LEVEL_LESSONS[level.id] || LEVEL_LESSONS.constitution;

  gameAudio.playBgm(level.bgm);

  let idx = 0;

  function markSeenAndEnterMaze() {
    gameTts.stop();
    gameAudio.playClick();
    updateProfile(profile.id, (p) => {
      if (p.levels[level.id]) p.levels[level.id].lessonSeen = true;
    });
    ctx.refreshState();
    ctx.goMaze(level.id, { skipLesson: true });
  }

  function render() {
    const state = ctx.getState();
    const slide = slides[idx];
    const isLast = idx === slides.length - 1;
    const voiceLabel = state.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF";
    const sfxLabel = state.settings.sfxMuted ? "🔇" : "🔊";
    const bgmLabel = state.settings.bgmEnabled ? "🎵ON" : "🎵OFF";

    rootEl.innerHTML = `
      <div class="hud-bar">
        <div class="hud-group">
          <button type="button" class="btn btn-sm" id="btnBackMap">🗺 Map</button>
          <span class="hud-title">📖 LV.${level.number} ${esc(level.name.toUpperCase())} LESSON</span>
        </div>
        <div class="hud-group">
          <span class="hud-pill" id="slideCounter">Slide ${idx + 1} / ${slides.length}</span>
          <button type="button" class="btn btn-icon" id="btnVoice">${voiceLabel}</button>
          <button type="button" class="btn btn-icon" id="btnSfx">${sfxLabel}</button>
          <button type="button" class="btn btn-icon" id="btnBgm">${bgmLabel}</button>
          <button type="button" class="btn btn-sm" id="btnSkipLesson">Skip ▶</button>
        </div>
      </div>

      <div class="pixel-panel" style="max-width:760px;margin:12px auto;padding:22px 24px;text-align:center;">
        <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:10px;flex-wrap:wrap;">
          <img class="sprite-avatar-sm" src="${assetUrl(hero.sprite)}" alt="${esc(hero.name)}" />
          <span class="hud-pill" style="background:${level.palette.badgeBg};">🏛️ ${esc(level.badge || "CIVICS")} BRIEFING</span>
          <button type="button" class="btn btn-gold btn-sm" id="btnReadAloud">🔊 Read Aloud</button>
        </div>

        <div style="font-size:clamp(44px,7.5vw,60px);line-height:1.15;margin:8px 0 6px;">${slide.icon}</div>
        <h2 style="font-family:var(--font-mono);font-size:clamp(18px,3.4vw,24px);margin:0 0 14px;color:var(--ink);">
          ${esc(slide.title)}
        </h2>

        <div class="pixel-panel-soft" style="text-align:left;padding:14px 18px;margin:0 auto 16px;max-width:640px;">
          <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:10px;font-size:clamp(14px,2.3vw,16px);line-height:1.5;color:var(--ink);">
            ${slide.bullets.map((b) => `<li><strong>${esc(b)}</strong></li>`).join("")}
          </ul>
        </div>

        <div style="display:flex;justify-content:center;gap:8px;margin-bottom:16px;" id="slideDots">
          ${slides
            .map(
              (_, i) =>
                `<button type="button" data-slide-dot="${i}" aria-label="Slide ${i + 1}" style="width:14px;height:14px;border-radius:50%;border:2px solid #1b2a4a;cursor:pointer;padding:0;background:${i === idx ? "#2563eb" : "#e2e8f0"};"></button>`
            )
            .join("")}
        </div>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          <button type="button" class="btn" id="btnPrevSlide"${idx === 0 ? " disabled" : ""}>◀ Back</button>
          <button type="button" class="btn ${isLast ? "btn-gold" : "btn-primary"}" id="btnNextSlide" style="font-size:15px;min-width:170px;justify-content:center;">
            ${isLast ? "🚀 START MAP ▶" : "Next Slide ▶"}
          </button>
        </div>
      </div>
    `;

    rootEl.querySelector("#btnBackMap")?.addEventListener("click", () => { gameAudio.playBack(); ctx.goWorldMap(); });
    rootEl.querySelector("#btnSkipLesson")?.addEventListener("click", markSeenAndEnterMaze);
    rootEl.querySelector("#btnReadAloud")?.addEventListener("click", () => {
      gameAudio.playClick();
      gameTts.speak(slide.spoken, { force: true });
    });
    rootEl.querySelector("#btnVoice")?.addEventListener("click", (e) => {
      const st = ctx.toggleVoice();
      e.currentTarget.textContent = st.settings.voiceEnabled !== false ? "🗣️ON" : "🗣️OFF";
    });
    rootEl.querySelector("#btnSfx")?.addEventListener("click", (e) => {
      const st = ctx.toggleSfx();
      e.currentTarget.textContent = st.settings.sfxMuted ? "🔇" : "🔊";
    });
    rootEl.querySelector("#btnBgm")?.addEventListener("click", (e) => {
      const st = ctx.toggleBgm(level.bgm);
      e.currentTarget.textContent = st.settings.bgmEnabled ? "🎵ON" : "🎵OFF";
    });
    rootEl.querySelector("#btnPrevSlide")?.addEventListener("click", () => {
      if (idx > 0) { gameAudio.playClick(); idx -= 1; render(); }
    });
    rootEl.querySelector("#btnNextSlide")?.addEventListener("click", () => {
      if (isLast) markSeenAndEnterMaze();
      else { gameAudio.playClick(); idx += 1; render(); }
    });
    rootEl.querySelectorAll("[data-slide-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        gameAudio.playClick();
        idx = Number(dot.dataset.slideDot);
        render();
      });
    });

    gameTts.speak(slide.spoken);
    setTimeout(() => rootEl.querySelector("#btnNextSlide")?.focus(), 40);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowRight" || e.key === "Enter") {
      if (e.key === "Enter" && document.activeElement?.tagName === "BUTTON" && document.activeElement.id !== "btnNextSlide") return;
      e.preventDefault();
      if (idx === slides.length - 1) markSeenAndEnterMaze();
      else { gameAudio.playClick(); idx += 1; render(); }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      gameAudio.playClick();
      idx -= 1;
      render();
    }
  }
  window.addEventListener("keydown", onKeyDown);

  render();
  return () => {
    gameTts.stop();
    window.removeEventListener("keydown", onKeyDown);
  };
}

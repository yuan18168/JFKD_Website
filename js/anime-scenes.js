/* Positions are measured on the uncropped scene, from its top left. */
const AnimeScenes = (() => {
  const clues = {
    conan: {
      x: 58, y: 84, width: 16, label: "查看路面的印記",
      line: "你看，這枚濕鞋印還留著清楚的花紋，留下它的人也許就在附近。",
      drawing: `<g transform="rotate(-27 40 24) translate(0 5) scale(1 .8)">
        <path d="M10 24c0-9 12-15 22-13 6 1 10 5 17 5l-1 13c-7-1-11-1-16 2-10 6-21 3-22-7Zm43-7 10 2c4 0 5 3 4 8-1 4-3 6-7 5l-8-2Z" fill="#879ba8" fill-opacity=".8" stroke="#385069" stroke-width="1"/>
        <path d="m16 19 8 8m1-14 9 11m0-9 7 7m14 0 8 2m-11 2 8 2" fill="none" stroke="#3c5467" stroke-width="2.4"/>
        <path d="M12 24q0-4 4-7" fill="none" stroke="#c1d5dc" stroke-width="1.4"/></g>`
    },
    haibara: {
      x: 73, y: 78, width: 15, label: "查看燈下的圖譜",
      line: "把兩條線疊起來看，前兩座波峰重合了，只有第三座多出一小截。",
      drawing: `<g transform="matrix(1 -.12 .3 .65 -7 14)" stroke-linejoin="round">
        <path d="M12 10h54v28H12z" fill="#d8e6df" fill-opacity=".80" stroke="#839795"/>
        <path d="M15 30h5l4-8 5 8h4l5-12 5 12h5l5-14 5 14h5" fill="none" stroke="#20748b" stroke-width="1.8"/>
        <path d="m48 30 5-20 5 20" fill="none" stroke="#b84c5b" stroke-width="1.8"/></g>`
    },
    ran: {
      x: 65, y: 73, width: 12, label: "查看木地板上的花瓣",
      line: "地板曬得暖暖的，這片花瓣卻還掛著水珠，看來它才剛落在這裡。",
      drawing: `<g transform="matrix(1 -.12 .3 .70 -2 10)">
        <ellipse cx="38" cy="29" rx="13" ry="4" fill="#704b34" opacity=".28"/>
        <path d="M25 29c-5-7 1-18 7-18l4 4 2-5c7 2 13 10 9 16-4 5-11 8-20 8l-5 2 4-6Z" fill="#eab3a4" stroke="#b58377"/>
        <path d="M28 31c4-6 10-13 16-16" fill="none" stroke="#c98a84"/><ellipse cx="41" cy="24" rx="3.2" ry="2.5" fill="#e6e2d1" stroke="#a49185"/></g>`
    },
    akai: {
      x: 43, y: 50, width: 13, label: "查看車側的後照鏡",
      line: "看後照鏡，那兩點並排的紅光，是另一輛車的尾燈。",
      drawing: `<path d="m59 29 13 6-2 5-15-7" fill="#191e27" stroke="#171b20" stroke-width="1.3"/>
        <path d="M6 17q12-9 50-10 12 2 10 13l-5 9q-27 10-49 5-7-5-6-17Z" fill="#252b37" stroke="#55596a" stroke-width="1.5"/>
        <path d="M11 18q14-8 44-8 9 1 7 8l-4 8q-23 8-42 5-5-2-5-13Z" fill="#39414e"/>
        <path d="m16 23 19-5 11 1 10-3" stroke="#535665" fill="none" stroke-width="1.5"/>
        <path d="m25 24 5-1m7-1 5-1" stroke="#f26c65" stroke-width="2.5"/>`
    },
    kogoro: {
      x: 81, y: 84, width: 14, label: "查看桌上的票根",
      line: "票根上印的是星期六，跟委託人說的星期日差了一天。",
      drawing: `<g transform="matrix(.95 -.17 .46 .68 -9 14)" stroke-linejoin="round"><path d="M12 12h53v7q-6 4 0 8v7H12v-7q6-4 0-8Z" fill="#efdbaa" stroke="#9c7950" stroke-width="1.4"/>
        <path d="M49 13v20" stroke="#7d6850" stroke-dasharray="2 2"/><path d="M17 17h20m-20 12h25" stroke="#917554" stroke-width="1.3"/>
        <text x="24" y="26" fill="#544538" font-size="10" font-weight="bold">六</text><path d="M55 17v12m3-12v12" stroke="#66513d"/></g>`
    },
    amuro: {
      x: 68, y: 80, width: 16, label: "查看桌上的杯碟",
      line: "杯碟底下露出一角摺好的紙條，有人想把訊息留給下一位客人。",
      drawing: `<defs><linearGradient id="anime-cup-glaze"><stop stop-color="#b7ada0"/><stop offset=".25" stop-color="#e1d8ca"/><stop offset=".74" stop-color="#eee8dd"/><stop offset="1" stop-color="#c3b6a3"/></linearGradient></defs>
        <ellipse cx="39" cy="33" rx="26" ry="5" fill="#613a2c" opacity=".28"/>
        <path d="m37 25 22-8 9 13-26 11-9-10Z" fill="#ecdfb6" stroke="#9e8a6a" stroke-width=".8"/>
        <path d="m57 19-2 8 10 1" fill="none" stroke="#ad9776"/><ellipse cx="32" cy="28" rx="23" ry="7" fill="#d6c9b5" stroke="#968575"/>
        <path d="M18 15q-1 15 13 16t15-16" fill="url(#anime-cup-glaze)" stroke="#938578"/><path d="M46 17q11-4 7 4-3 5-9 4" fill="none" stroke="#dbcfb9" stroke-width="3"/>
        <ellipse cx="32" cy="15" rx="14" ry="4.5" fill="#513c31" stroke="#e6e1d4" stroke-width="1.6"/><path d="M23 14q4-2 8-2" fill="none" stroke="#b49b87"/>`
    },
    kid: {
      x: 69, y: 42, width: 12, label: "查看風中的卡片",
      line: "把預告函斜對著月光，紙上的月牙水印就現身了。",
      drawing: `<g transform="rotate(-21 40 24)"><path d="M15 12q16-3 47 0l-2 24q-21-5-46 0Z" fill="#dfdfde" stroke="#657384" stroke-width="1.5"/>
        <path d="M41 15a7 7 0 1 0 5 10 8 8 0 0 1-5-10Z" fill="#abb9c9"/><path d="M22 20h10m-11 5h8m19 4h7" fill="none" stroke="#8794a4" stroke-width="1.3"/></g>`
    },
    heiji: {
      x: 69, y: 70, width: 14, label: "查看河面的倒影",
      line: "橋上看不到的招牌，在水裡露出了半個「章」字，店就在雨棚後面。",
      drawing: `<defs><clipPath id="anime-ripple"><path d="M16 2h44l-3 7 6 7-8 5 1 7-7 4 3 7-18 1-4 7H16Z"/></clipPath>
        <linearGradient id="anime-river-glint" x2="0" y2="1"><stop stop-color="#e4ac6b" stop-opacity=".56"/><stop offset=".23" stop-color="#f9c779" stop-opacity=".87"/><stop offset=".37" stop-color="#d48c58" stop-opacity=".44"/><stop offset=".55" stop-color="#f5bb70" stop-opacity=".85"/><stop offset="1" stop-color="#eca366" stop-opacity=".53"/></linearGradient></defs>
        <g transform="matrix(1.1 .02 -.23 -.88 3 45)" clip-path="url(#anime-ripple)" fill="none" stroke="url(#anime-river-glint)" stroke-width="2.8">
          <path d="m39 3 3 3m-18 3h33m-27 3 4 6m15-6-4 6m-24 2h38M27 24h26v12H27zm1 6h23m-28 11h32m-15-4v10"/>
        </g><path d="M19 30h8m25-6h7" fill="none" stroke="#d69e6c" opacity=".63" stroke-width="1.3"/>`
    },
    chihaya: {
      x: 84, y: 82, width: 19, label: "查看路面的胎痕",
      line: "看這兩道還濕著的胎痕，剛才那輛車是沿著彎道往前開的。",
      drawing: `<g fill="none" stroke-linecap="round"><path d="M7 44q24-8 40-35m-12 35Q57 30 67 7" stroke="#252e38" opacity=".62" stroke-width="3.7"/>
        <path d="M7 44q24-8 40-35m-12 35Q57 30 67 7" stroke="#78818a" opacity=".65" stroke-width="1" stroke-dasharray="2 4"/></g>`
    },
    vermouth: {
      x: 80, y: 83, width: 16, label: "查看化妝台上的面具",
      line: "看面具邊緣那一抹粉底，今晚有人在這面鏡子前換過一張臉。",
      drawing: `<defs><linearGradient id="anime-mask-skin" x2=".9" y2="1"><stop stop-color="#f1d5b4"/><stop offset=".55" stop-color="#d6ad91"/><stop offset="1" stop-color="#b99680"/></linearGradient></defs>
        <ellipse cx="42" cy="33" rx="24" ry="5" fill="#57352b" opacity=".28"/>
        <g transform="matrix(.91 -.20 .45 .67 -3 18)"><path d="M16 18q2-10 15-12 7-1 15 4l10 2-3 8 7 2-7 4-3 5q-1 9-8 13-13 0-23-12-6-7-3-14Z" fill="url(#anime-mask-skin)" stroke="#9e795f"/>
        <path d="M24 19q6-5 15-2m-13 5q6-6 13-3-4 6-13 3Z" fill="#826655" stroke="#9b7963"/>
        <path d="m47 17-2 9 6-1m-8 9q3 2 6-1" fill="none" stroke="#a4826e" stroke-width="1.1"/>
        <path d="M18 17q-4 8 7 17l7 4" stroke="#be8a62" stroke-width="3" fill="none" opacity=".85"/></g>`
    }
  };

  function supports(world) {
    return world?.series === "conan" || world?.series === "sanrio";
  }

  function applyPalette(body, world) {
    if (supports(world)) {
      body.dataset.animeSeries = world.series;
      body.style.setProperty("--anime-accent", world.color);
      body.style.setProperty("--anime-paper", world.bg);
    } else if (body.hasAttribute("data-anime-series")) {
      delete body.dataset.animeSeries;
      body.style.removeProperty("--anime-accent");
      body.style.removeProperty("--anime-paper");
    }
  }

  function sceneImage(world, hero = false) {
    return `<img class="anime-scene-image" src="images/redesign/${escapeHtml(world.image)}" width="1672" height="941"
      alt="${hero ? escapeHtml(world.character + " · " + world.scene) : ""}"
      ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }

  function themeArt(world) {
    return `<div class="theme-art anime-thumbnail">${sceneImage(world)}</div>`;
  }

  function companion(world, slot) {
    const actions = typeof THEME_COPY !== "undefined" && THEME_COPY[world.id]?.home?.actions;
    return `<span class="character-stage character-stage-${slot} anime-companion">
      <img src="images/redesign/anime-scenes/poses/${world.id}-${slot}.webp" class="anime-pose" alt="${actions ? escapeHtml(actions[slot]) : ''}" loading="lazy" decoding="async">
    </span>`;
  }

  function clueButton(world, revealed) {
    const clue = clues[world.id];
    return `<button type="button" class="anime-clue" data-clue="${world.id}"
      style="--clue-x:${clue.x}%;--clue-y:${clue.y}%;--clue-width:${clue.width}%"
      aria-label="${clue.label}" aria-controls="anime-clue-answer" aria-expanded="${revealed}">
      <svg viewBox="0 0 80 48" aria-hidden="true" focusable="false">${clue.drawing}</svg>
    </button>`;
  }

  function reply(world) {
    return `${world.character}：「${clues[world.id].line}」`;
  }

  function hero(world, student, quote) {
    const clue = clues[world.id];
    const studentKey = String(student.id || student.name || "");
    // Checking a task redraws the whole home. Keep the discovery on that same open scene.
    const previous = document.querySelector("#homeBody > .anime-hero");
    const revealed = Boolean(clue && previous?.dataset.theme === world.id &&
      previous.dataset.student === studentKey && previous.querySelector('.anime-clue[aria-expanded="true"]'));
    return `<section class="anime-hero anime-hero-${world.series}" data-theme="${world.id}"
      data-student="${escapeHtml(studentKey).replaceAll('"', '&quot;')}" style="--anime-accent:${world.color};--anime-paper:${world.bg}"
      aria-label="${escapeHtml(world.character)}專屬場景">
      <div class="anime-scene">${sceneImage(world, true)}${clue ? clueButton(world, revealed) : ""}</div>
      <div class="anime-copy">
        <span class="anime-series">${THEME_SERIES[world.series]}</span>
        <h2>${escapeHtml(world.character)}</h2>
        <p class="anime-scene-title">${escapeHtml(world.scene)}</p>
        <p class="anime-intro">${escapeHtml(world.tagline)}</p>
        ${quote && quote !== world.tagline ? `<p class="anime-encouragement">「${escapeHtml(quote)}」</p>` : ""}
      </div>
      ${clue ? `<div class="anime-discovery">
        <p class="anime-invitation"${revealed ? " hidden" : ""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6" stroke-linecap="round"/></svg><span>仔細看看，點一下你發現的線索。</span></p>
        <p id="anime-clue-answer" class="anime-answer" role="status" aria-live="polite">${revealed ? escapeHtml(reply(world)) : ""}</p>
      </div>` : ""}
    </section>`;
  }

  document.addEventListener("click", event => {
    const button = event.target.closest?.("button.anime-clue");
    if (!button || button.getAttribute("aria-expanded") === "true") return;
    const scene = button.closest(".anime-hero");
    const world = JDesign.worlds[button.dataset.clue];
    if (!scene || !world || !clues[world.id]) return;
    button.setAttribute("aria-expanded", "true");
    scene.querySelector(".anime-invitation").hidden = true;
    scene.querySelector(".anime-answer").textContent = reply(world);
  });

  return {supports, applyPalette, themeArt, companion, hero};
})();

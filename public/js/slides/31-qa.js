/* 31 · Q&A  (closing slide — the only one with looping animation) */
{
  const { Slide, Glow, Handwrite, photos, esc } = HMS;

  const REPO = 'https://github.com/Alaa2391/DEPI_GIZ5_SWD6_Final-Project_Team1_-Hospital-Mangement-System-';

  // Five avatars fixed on a ring of radius 250 (centre 320,320), 72° apart, starting at the top.
  // `photo` (from the list in js/components.js) shows a round picture instead of the letter.
  const members = [
    { letter: 'A', name: 'Alaa',   color: 'sky',  hex: '#67CFF5', photo: photos.alaa },
    { letter: 'E', name: 'Esraa',  color: 'lav',  hex: '#C3A6F7', photo: photos.esraa },
    { letter: 'M', name: 'Madiha', color: 'mint', hex: '#3EE6B4', photo: photos.madiha },
    { letter: 'S', name: 'Shaza',  color: 'crim', hex: '#C9184A', photo: photos.shaza },
    { letter: 'T', name: 'Toqa',   color: 'pink', hex: '#FF7A93', photo: photos.toqa }
  ];

  const CENTER = 320;
  const RADIUS = 250;
  const point = (i) => {
    const angle = (-90 + i * 72) * Math.PI / 180;
    return { x: CENTER + RADIUS * Math.cos(angle), y: CENTER + RADIUS * Math.sin(angle) };
  };
  const r1 = (n) => Math.round(n * 10) / 10;

  // Thin ring split into 5 arcs (15° gap either side of each avatar); every arc
  // is a gradient from one member's colour to the next. The whole ring rotates.
  const arc = (i) => {
    const a0 = (-90 + i * 72 + 15) * Math.PI / 180;
    const a1 = (-90 + (i + 1) * 72 - 15) * Math.PI / 180;
    const x0 = r1(CENTER + RADIUS * Math.cos(a0)), y0 = r1(CENTER + RADIUS * Math.sin(a0));
    const x1 = r1(CENTER + RADIUS * Math.cos(a1)), y1 = r1(CENTER + RADIUS * Math.sin(a1));
    return `<path d="M${x0} ${y0}A${RADIUS} ${RADIUS} 0 0 1 ${x1} ${y1}" fill="none" stroke="url(#qa-arc-${i})" stroke-width="3" stroke-linecap="round"/>`;
  };
  const gradient = (i) => {
    const from = point(i), to = point((i + 1) % members.length);
    return `<linearGradient id="qa-arc-${i}" gradientUnits="userSpaceOnUse" x1="${r1(from.x)}" y1="${r1(from.y)}" x2="${r1(to.x)}" y2="${r1(to.y)}">` +
      `<stop offset="0" stop-color="${members[i].hex}"/><stop offset="1" stop-color="${members[(i + 1) % members.length].hex}"/></linearGradient>`;
  };

  const ring = `
    <svg class="tc-ring spin-slow" viewBox="0 0 640 640" width="640" height="640" aria-hidden="true">
      <defs>${members.map((m, i) => gradient(i)).join('')}</defs>
      <circle cx="320" cy="320" r="300" fill="none" stroke="#F7F7F8" stroke-opacity=".06" stroke-width="1"/>
      <circle cx="320" cy="320" r="190" fill="none" stroke="#F7F7F8" stroke-opacity=".08" stroke-width="1" stroke-dasharray="2 8"/>
      ${members.map((m, i) => arc(i)).join('')}
    </svg>`;

  // 270° arc with a dot at its end — this spins, the letter / photo stays still.
  const spinner = (hex) => `
    <svg class="tc-spin spin-fast" viewBox="0 0 136 136" width="136" height="136" aria-hidden="true">
      <path d="M68 4A64 64 0 1 1 4 68" fill="none" stroke="${hex}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="68" cy="4" r="5" fill="${hex}"/>
    </svg>`;

  Slide({
    title: 'Q&A',
    bg: 'deep',
    footer: false,
    glow: [Glow('tr', 'teal'), Glow('bl', 'lavender')],

    body: `
      <div class="label c-sky rise">DEPI / GIZ5 / SWD6 · TEAM (A)</div>
      <div class="spacer"></div>

      <div class="qa-title rise d2">Q&amp;A</div>
      <p class="lead qa-names rise d4">Alaa · Esraa · Madiha · Shaza · Toqa</p>

      <a class="gh-btn rise d6" href="${REPO}" target="_blank" rel="noopener noreferrer">
        <span class="gh-logo"><img src="assets/github-mark.png" alt="GitHub"></span>
        <span>
          <span class="gh-btn-title">View project repo on GitHub</span>
          <span class="gh-btn-sub">github.com/Alaa2391 · Hospital Management System</span>
        </span>
        <span class="gh-btn-arrow">→</span>
      </a>

      <div class="spacer"></div>
    `,

    overlay: `
      ${Handwrite('Thank you!', { x: 680, y: 426, size: 96, at: 0.9, dur: 1.1 })}

      <div class="team-circle pop d3">
        ${ring}
        ${members.map((m, i) => {
          const p = point(i);
          return `
            <div class="tc-node c-${m.color} pop" style="left:${r1(p.x)}px;top:${r1(p.y)}px;--d:${420 + i * 110}ms">
              <div class="tc-avatar">
                ${m.photo ? `<img src="${m.photo}" alt="${esc(m.name)}">` : m.letter}
              </div>
              ${spinner(m.hex)}
            </div>`;
        }).join('')}
        <div class="tc-hub pop" style="--d:320ms">
          <div class="tc-hms">HMS</div>
          <div class="label">Project</div>
        </div>
      </div>
    `
  });
}

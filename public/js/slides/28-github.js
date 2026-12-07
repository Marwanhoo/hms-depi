/* 28 · GitHub & Team Collaboration */
{
  const { Slide, Glow, PillBar, esc } = HMS;

  const REPO = 'https://github.com/Alaa2391/DEPI_GIZ5_SWD6_Final-Project_Team1_-Hospital-Mangement-System-';

  // `underline: true` draws the hand-drawn wavy line under that caption.
  const steps = [
    { color: 'sky',  title: 'Shared Skeleton',          caption: 'Collaborative team design' },
    { color: 'lav',  title: 'Individual Contributions', caption: 'Five business modules' },
    { color: 'mint', title: 'Integration & Merge',      caption: 'Unified automation suite' },
    { color: 'crim', title: 'Stable Release',           caption: 'v2.0-sprint4-stable', underline: true }
  ];

  // The wavy line scales to the width of the text above it.
  const underline = `
    <svg class="pen" viewBox="0 0 300 26" style="--pen:var(--crimson);--pen-w:6.4" aria-hidden="true">
      <path d="M4 14C60 4 120 22 180 12C220 6 260 16 294 10" pathLength="1" style="--at:1.5s;--dur:.7s"/>
    </svg>`;

  Slide({
    title: 'GitHub & Team Collaboration',
    glow: [Glow('mr', 'crimson')],
    notes: 'We built the shared skeleton together, each added a business module, then integrated and merged everything into one suite through pull requests. The stable release is tagged v2.0-sprint4-stable, with README documentation in the repository.',

    body: `
      <div class="label c-crim rise">Collaboration · GitHub</div>
      <h2 class="h2 rise d1">GitHub &amp; Team Collaboration</h2>

      <div class="gh-flow">
        ${steps.map((s, i) => {
          const delay = 150 + i * 150;
          return `
            <div class="gh-step c-${s.color}">
              ${PillBar(s.title, { delay })}
              <div class="tl-stem grow-y" style="--d:${delay + 100}ms"></div>
              <p class="rise" style="--d:${delay + 100}ms">
                ${s.underline
                  ? `<span class="underlined">${esc(s.caption)}${underline}</span>`
                  : esc(s.caption)}
              </p>
            </div>`;
        }).join('')}
      </div>

      <div class="card repo-card rise d14">
        <span class="label c-mint">Repository</span>
        <a href="${REPO}" target="_blank" rel="noopener noreferrer">View Project Repository on GitHub</a>
      </div>

      <div class="pills gh-pills">
        <span class="pill dark pop d15">Version Control</span>
        <span class="pill dark pop d16">Pull Request &amp; Merge</span>
        <span class="pill dark pop d17">README Documentation</span>
      </div>
    `
  });
}

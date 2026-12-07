/* 29 · Challenges & Lessons Learned   (DRAFT content — edit the pairs below)
   Each row is revealed with one click. */
{
  const { Slide, Glow, esc } = HMS;

  // [challenge, lesson learned]
  const rows = [
    ['Setting up the local HMS environment (Docker + PostgreSQL)',
     'Document the setup once and share it with the whole team.'],
    ['Unstable locators on dynamic HMS pages',
     'Use explicit waits and keep locators inside Page Objects.'],
    ['Five people building one automation framework',
     'Agree on a shared skeleton before writing module tests.'],
    ['Limited time in each sprint',
     'Prioritize critical business scenarios first.']
  ];

  Slide({
    title: 'Challenges & Lessons Learned',
    glow: [Glow('tl', 'crimson')],
    notes: 'DRAFT: placeholder challenges and lessons; replace them with the team’s own. Click to reveal each challenge and what we learned from it.',

    body: `
      <div class="label c-crim rise">Wrap-up</div>
      <h2 class="h2 rise d1">Challenges &amp; Lessons Learned</h2>

      <div class="lessons">
        ${rows.map(([challenge, lesson]) => `
          <div class="lesson-row frag">
            <div class="card">
              <div class="label c-crim">Challenge</div>
              ${esc(challenge)}
            </div>
            <span class="sep">→</span>
            <div class="card">
              <div class="label c-mint">Lesson learned</div>
              ${esc(lesson)}
            </div>
          </div>`).join('')}
      </div>
    `
  });
}

/* 21 · Team Brainstorming & Framework Design */
{
  const { Slide, Glow, Handwrite, esc, pad2 } = HMS;

  // `photo` replaces the initial with a round picture.
  const people = [
    { initial: 'A', name: 'Alaa',   color: 'sky' },
    { initial: 'E', name: 'Esraa',  color: 'lav' },
    { initial: 'M', name: 'Madiha', color: 'mint' },
    { initial: 'S', name: 'Shaza',  color: 'crim', photo: 'assets/shaza.png' },
    { initial: 'T', name: 'Toqa',   color: 'pink' }
  ];

  const flow = [
    { color: 'sky',  title: 'Shared Components', text: 'Reusable framework' },
    { color: 'lav',  title: 'Module Allocation', text: 'Individual implementation' },
    { color: 'mint', title: 'Integration',       text: 'Unified test suite' }
  ];

  Slide({
    title: 'Team Brainstorming & Framework Design',
    glow: [Glow('bc', 'lavender')],
    notes: 'All five of us brainstormed the architecture together and agreed on a shared project skeleton and core tests. Then we split the modules for individual implementation and integrated everything into one unified suite. One team, one framework, shared ownership.',

    body: `
      <div class="label c-mint rise">UI Automation · Teamwork</div>
      <h2 class="h2 rise d1">Team Brainstorming &amp; Framework Design</h2>

      <div class="people">
        ${people.map((p, i) => `
          <div class="person pop d${i + 2}">
            <div class="avatar lg c-${p.color}">
              ${p.photo ? `<img src="${p.photo}" alt="${esc(p.name)}">` : esc(p.initial)}
            </div>
            <span>${esc(p.name)}</span>
          </div>`).join('')}
      </div>

      <div class="brain-bar rise d7">
        <h3 class="h3">Collaborative Team Brainstorming</h3>
        <span class="t-soft">Shared architecture • Project skeleton • Core tests</span>
      </div>

      <div class="flow">
        ${flow.map((f, i) => `
          ${i ? `<span class="sep rise d${i * 2 + 8}">→</span>` : ''}
          <div class="card c-${f.color} rise d${i * 2 + 9}">
            <span class="pill sm">${pad2(i + 1)}</span>
            <h3 class="h3">${esc(f.title)}</h3>
            <p>${esc(f.text)}</p>
          </div>`).join('')}
      </div>
    `,

    overlay: `
      ${Handwrite('One Team. One Framework. Shared Ownership.', { x: 128, y: 836, size: 58, at: 1.4, dur: 1.4 })}
    `
  });
}

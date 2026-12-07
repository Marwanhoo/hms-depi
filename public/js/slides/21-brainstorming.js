/* 21 · Team Brainstorming & Framework Design */
{
  const { Slide, Glow, Handwrite, photos, esc, pad2 } = HMS;

  // `photo` (from the list in js/components.js) replaces the initial with a round picture.
  const people = [
    { initial: 'A', name: 'Alaa',   color: 'sky',  photo: photos.alaa },
    { initial: 'E', name: 'Esraa',  color: 'lav',  photo: photos.esraa },
    { initial: 'M', name: 'Madiha', color: 'mint', photo: photos.madiha },
    { initial: 'S', name: 'Shaza',  color: 'crim', photo: photos.shaza },
    { initial: 'T', name: 'Toqa',   color: 'pink', photo: photos.toqa }
  ];

  const flow = [
    { color: 'sky',  title: 'Shared Components', text: 'Reusable framework' },
    { color: 'lav',  title: 'Module Allocation', text: 'Individual implementation' },
    { color: 'mint', title: 'Integration',       text: 'Unified test suite' }
  ];

  Slide({
    title: 'Team Brainstorming & Framework Design',
    glow: [Glow('bc', 'lavender')],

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
            <span class="pill sm pop" style="--d:${(i * 2 + 9) * 50 + 120}ms">${pad2(i + 1)}</span>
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

/* 01 · Cover */
{
  const { Slide, Glow, Handwrite, PenPath, PillBar } = HMS;

  // The team "staircase": every bar sits 74px lower and 40px further right.
  const team = [
    { name: 'Alaa Ahmed Abdelghany Shehata',   color: 'sky', chip: 'LEAD' },
    { name: 'Esraa Fathy Abdullah Saleh',      color: 'lav' },
    { name: 'Madiha Mahmoud Aboelaez Mahmoud', color: 'mint' },
    { name: 'Shaza Rabee Mohamed Mohamed',     color: 'crim' },
    { name: 'Toqa Adel Mohamed Mohamed',       color: 'pink' }
  ];

  Slide({
    title: 'Cover',
    pad: 'cover',
    footer: false,
    glow: [Glow('tr', 'teal'), Glow('bl', 'lavender')],
    notes: 'Welcome everyone. We are Team A from DEPI GIZ5 SWD6. Our graduation project covers software testing and quality assurance across two systems: a Hospital Management System and the Automation Exercise e-commerce platform, using manual, API and UI automation testing. Our team: Alaa (team leader), Esraa, Madiha, Shaza and Toqa.',

    body: `
      <div class="label c-sky rise">DEPI / GIZ5 / SWD6 · TEAM (A)</div>
      <div class="spacer"></div>

      <h1 class="h1">
        <span class="rise d2">Software Testing &amp;</span>
        <span class="rise d3">Quality Assurance</span>
      </h1>
      <p class="lead s01-lead rise d5">Hospital Management System &amp; Automation Exercise</p>
      <div class="pills">
        <span class="pill c-sky pop d7">Manual Testing</span>
        <span class="pill c-lav pop d8">API Testing</span>
        <span class="pill c-mint pop d9">UI Automation</span>
      </div>

      <div class="spacer"></div>
    `,

    overlay: `
      <div class="label c-mint abs rise d3" style="left:1080px;top:542px">Team Members</div>

      ${team.map((member, i) => PillBar(member.name, {
        color: member.color,
        chip: member.chip,
        delay: 200 + i * 100,
        style: `position:absolute;left:${1080 + i * 40}px;top:${604 + i * 74}px;width:634px`
      })).join('')}

      ${Handwrite('graduation project!', { x: 540, y: 236, size: 56, at: 1.0, dur: 0.8 })}
      ${PenPath({
        x: 450, y: 276, w: 110, h: 84,
        strokes: [
          { d: 'M100 10C70 6 30 18 20 52C16 64 16 70 18 76', at: 1.6, dur: 0.5 },
          { d: 'M6 64L18 78L32 66', at: 2.1, dur: 0.25 }
        ]
      })}
    `
  });
}

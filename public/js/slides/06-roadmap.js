/* 06 · Project Roadmap & Sprint Planning  (signature slide) */
{
  const { Slide, Glow, Handwrite, PenPath, PillBar, esc } = HMS;

  // Each block is 420px further right and 65px lower than the one before.
  const sprints = [
    { color: 'sky',  phase: 'Planning',            width: 560,
      text: 'Project selection, scope, environment setup and system assessment.',
      output: 'Test Plan & Roadmap' },
    { color: 'lav',  phase: 'Analysis & Design',   width: 560,
      text: 'Manual test design, execution, defect reporting and API test design.',
      output: 'Test Cases & Bug Reports' },
    { color: 'mint', phase: 'Implementation',      width: 560,
      text: 'API testing, automation framework and module implementation.',
      output: 'Postman Collection & Automation Scripts' },
    { color: 'crim', phase: 'Execution & Closure', width: 404,
      text: 'Integrated automation execution, results analysis and final documentation.',
      output: 'Test Closure Report & Final Deliverables' }
  ];

  Slide({
    title: 'Project Roadmap & Sprint Planning',
    glow: [Glow('tl', 'mint'), Glow('br', 'crimson')],
    notes: 'We worked in four sprints. Sprint 1 was planning, ending with the test plan and roadmap. Sprint 2 was analysis and design: test cases and bug reports. Sprint 3 was implementation: the Postman collection and automation scripts. Sprint 4, where we are now, was execution and closure, ending with the test closure report and final deliverables.',

    body: `
      <h2 class="h2 rise">Project Roadmap &amp; Sprint Planning</h2>
    `,

    overlay: `
      <!-- timeline axis -->
      <svg class="axis fade d1" width="1680" height="24" viewBox="0 0 1680 24" aria-hidden="true">
        <path d="M0 12H1662"/>
        <path d="M1652 5L1664 12L1652 19"/>
      </svg>
      <div class="axis-labels">
        ${sprints.map((s, i) => `<div class="rise d${i + 1}">Sprint 0${i + 1}</div>`).join('')}
      </div>

      <!-- four staggered sprint blocks: bar grows, then stem + text follow 100ms later -->
      ${sprints.map((s, i) => {
        const delay = 150 + i * 150;
        return `
          <div class="sprint c-${s.color}" style="left:${128 + i * 420}px;top:${320 + i * 65}px;width:${s.width}px">
            ${PillBar(s.phase, { delay })}
            <div class="tl-stem grow-y" style="--d:${delay + 100}ms"></div>
            <div class="sprint-text rise" style="--d:${delay + 100}ms">
              <div class="label">Sprint 0${i + 1}</div>
              <p>${esc(s.text)}</p>
              <strong>→ ${esc(s.output)}</strong>
            </div>
          </div>`;
      }).join('')}

      <!-- pen annotation: circle Sprint 04 → write WE'RE HERE → arrow -->
      ${PenPath({
        x: 1348, y: 214, w: 214, h: 92,
        strokes: [
          { d: 'M30 20C72 4 172 6 196 36C212 62 156 84 96 84C36 84 6 68 10 46C14 26 56 14 126 12', at: 1.3, dur: 1.0 }
        ]
      })}
      ${Handwrite('WE’RE HERE', { x: 1596, y: 146, size: 44, at: 2.2, dur: 0.8 })}
      ${PenPath({
        x: 1520, y: 176, w: 92, h: 72,
        strokes: [
          { d: 'M86 10C62 6 58 28 68 34C78 40 72 18 52 26C36 32 26 46 20 58', at: 2.9, dur: 0.5 },
          { d: 'M10 48L18 62L32 56', at: 3.4, dur: 0.25 }
        ]
      })}
    `
  });
}

/* 12 · Manual Testing Walkthrough */
{
  const { Slide, Glow, WalkCards, Handwrite } = HMS;

  Slide({
    title: 'Manual Testing Walkthrough',
    glow: [Glow('tc', 'teal')],
    notes: 'Now each of us will walk through our own module live from the Excel documentation: the test cases, how they ran, and the bug reports with severity and evidence.',

    body: `
      <div class="label c-lav rise">Manual Testing · Walkthrough</div>
      <h2 class="h2 rise d1">Manual Testing Walkthrough</h2>

      <p class="lead walk-lead rise d2">Each team member will present their assigned module directly from the Excel testing documentation.</p>

      ${WalkCards([
        { tag: 'EXCEL', color: 'sky',  title: 'Test Cases',  text: 'Scenarios • Execution • Results' },
        { tag: 'EXCEL', color: 'crim', title: 'Bug Reports', text: 'Defects • Severity • Evidence' }
      ])}

      <div class="spacer"></div>
      <div class="pills">
        <span class="pill dark pop d8">Individual Contributions &amp; Practical Walkthrough</span>
      </div>
    `,

    overlay: `
      ${Handwrite('live from Excel!', { x: 1300, y: 760, size: 56, at: 1.0, dur: 0.8 })}
    `
  });
}

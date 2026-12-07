/* 17 · API Testing Walkthrough */
{
  const { Slide, Glow, WalkCards, Handwrite } = HMS;

  Slide({
    title: 'API Testing Walkthrough',
    glow: [Glow('tl', 'crimson')],
    notes: 'Now each of us will demonstrate our API area live in Postman, then show the test cases and bug reports in Excel.',

    body: `
      <div class="label c-sky rise">API Testing · Walkthrough</div>
      <h2 class="h2 rise d1">API Testing Walkthrough</h2>

      <p class="lead walk-lead rise d2">Each team member will demonstrate their assigned API testing activities using Postman and Excel documentation.</p>

      ${WalkCards([
        { tag: 'POSTMAN', color: 'crim', title: 'Postman',     text: 'Requests & Responses' },
        { tag: 'EXCEL',   color: 'sky',  title: 'Test Cases',  text: 'Scenarios & Results' },
        { tag: 'EXCEL',   color: 'lav',  title: 'Bug Reports', text: 'Defects & Evidence' }
      ])}

      <div class="spacer"></div>
      <div class="pills">
        <span class="pill dark pop d10">Individual Contributions &amp; Practical Demonstration</span>
      </div>
    `,

    overlay: `
      ${Handwrite('live in Postman!', { x: 1290, y: 760, size: 56, at: 1.0, dur: 0.8 })}
    `
  });
}

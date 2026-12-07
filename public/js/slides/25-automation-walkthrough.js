/* 25 · Automation Testing Walkthrough */
{
  const { Slide, Glow, WalkCards, Handwrite } = HMS;

  Slide({
    title: 'Automation Testing Walkthrough',
    glow: [Glow('br', 'lavender')],
    notes: 'Now each of us will open IntelliJ and walk through our page objects, test classes and assertions, then run the tests and show the TestNG results.',

    body: `
      <div class="label c-mint rise">UI Automation · Walkthrough</div>
      <h2 class="h2 rise d1">Automation Testing Walkthrough</h2>

      <p class="lead walk-lead rise d2">Each team member will demonstrate their automation implementation directly from IntelliJ IDEA.</p>

      ${WalkCards([
        { tag: 'INTELLIJ', color: 'mint', title: 'Page Objects',   text: 'Locators & Methods' },
        { tag: 'INTELLIJ', color: 'lav',  title: 'Test Classes',   text: 'Scenarios & Assertions' },
        { tag: 'TESTNG',   color: 'crim', title: 'Test Execution', text: 'TestNG Results' }
      ])}

      <div class="spacer"></div>
      <div class="pills">
        <span class="pill dark pop d10">Individual Implementation • Shared Framework</span>
      </div>
    `,

    overlay: `
      ${Handwrite('live in IntelliJ!', { x: 1290, y: 760, size: 56, at: 1.0, dur: 0.8 })}
    `
  });
}

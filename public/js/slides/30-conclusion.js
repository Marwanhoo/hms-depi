/* 30 · Conclusion & Recommendations */
{
  const { Slide, Glow, esc } = HMS;

  const conclusion = [
    'Validated core HMS workflows with 370 manual test cases, 95.9% completed.',
    'Reported 87 HMS defects, including 2 critical and 27 high.',
    'Validated 184 Automation Exercise API cases with an 88.6% pass rate.',
    'Delivered a reusable POM framework: 24 of 24 automated tests passing.'
  ];

  const recommendations = [
    'Fix the 2 critical and 27 high HMS defects first.',
    'Add dedicated regression testing.',
    'Integrate the automation suite into CI/CD.',
    'Extend to cross-browser and performance testing.'
  ];

  const list = (items, firstDelay) => items.map((item, i) => `
    <div class="rise d${firstDelay + i}"><i class="dot"></i><span>${esc(item)}</span></div>`).join('');

  Slide({
    title: 'Conclusion & Recommendations',
    glow: [Glow('br', 'mint')],

    body: `
      <div class="label c-crim rise">Wrap-up</div>
      <h2 class="h2 rise d1">Conclusion &amp; Recommendations</h2>

      <div class="wrap-grid">
        <div class="card c-mint rise d2">
          <div class="label">Conclusion</div>
          <div class="dot-list top">${list(conclusion, 4)}</div>
        </div>

        <div class="card c-crim rise d4">
          <div class="label">Recommendations</div>
          <div class="dot-list top">${list(recommendations, 6)}</div>
        </div>
      </div>
    `
  });
}

/* 26 · Automation Execution Results */
{
  const { Slide, Glow, Handwrite, esc } = HMS;

  // count: true → the number counts up from 0
  const tiles = [
    { value: 24, caption: 'Passed', count: true },
    { value: 0,  caption: 'Failed' },
    { value: 0,  caption: 'Errors' },
    { value: 0,  caption: 'Skipped' }
  ];

  const run = [
    ['Execution Time', '3 min 42 sec'],
    ['Execution Tool', 'Maven & TestNG'],
    ['Build Status',   'BUILD SUCCESS', 'ok'],
    ['Execution Date', '06 December 2026']
  ];

  Slide({
    title: 'Automation Execution Results',
    glow: [Glow('tl', 'mint'), Glow('br', 'teal')],
    notes: 'The full automation suite passed: 24 of 24 tests, with no failures, errors or skips. It ran with Maven and TestNG in 3 minutes 42 seconds, with BUILD SUCCESS, on 6 December 2026.',

    body: `
      <div class="label c-mint rise">UI Automation · Results</div>
      <h2 class="h2 rise d1">Automation Execution Results</h2>

      <div class="split">
        <div class="split-left narrow">
          <div class="pass-num rise d2" data-count>100%</div>
          <div class="label c-mint rise d3">Pass rate</div>

          <div class="result-tiles">
            ${tiles.map((t, i) => `
              <div class="rtile rise d${i + 4}">
                <div class="rtile-num"${t.count ? ' data-count' : ''}>${t.value}</div>
                <div>${esc(t.caption)}</div>
              </div>`).join('')}
          </div>
        </div>

        <div class="split-right">
          <div class="card run-card rise d5">
            ${run.map(([key, value, cls]) => `
              <div class="run-row"><span>${esc(key)}</span><span${cls ? ` class="${cls}"` : ''}>${esc(value)}</span></div>`).join('')}
          </div>
        </div>
      </div>
    `,

    overlay: `
      ${Handwrite('all green!', { x: 430, y: 318, size: 58, at: 1.5, dur: 0.8 })}
    `
  });
}

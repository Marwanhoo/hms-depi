/* 13 · Manual Test Execution Results */
{
  const { Slide, Glow, KpiRow } = HMS;

  // One stacked bar: [label, count, percent, colour]
  const status = [
    ['Passed',      252, 68.1, 'mint'],
    ['Failed',      103, 27.8, 'crim'],
    ['Blocked',      14,  3.8, 'lav'],
    ['In progress',   1,  0.3, 'grey']
  ];

  Slide({
    title: 'Manual Test Execution Results',
    glow: [Glow('mr', 'mint')],
    notes: 'We executed 370 manual test cases. 355 were completed, a 95.9% completion rate. Of the completed tests, 71% passed: 252 passed, 103 failed, 14 were blocked and 1 is in progress.',

    body: `
      <div class="label c-lav rise">Manual Testing · Results</div>
      <h2 class="h2 rise d1">Manual Test Execution Results</h2>

      ${KpiRow([
        { value: '370',   caption: 'Total test cases', count: true, mint: true },
        { value: '71.0%', caption: 'Pass rate · passed ÷ (passed + failed)' },
        { value: '95.9%', caption: 'Completion rate' }
      ])}

      <div class="label chart-label rise d5">Execution status · 370 cases</div>
      <div class="stack big grow" style="--d:450ms">
        ${status.map(([, , pct, color]) => `<i class="c-${color}" style="width:${pct}%"></i>`).join('')}
      </div>

      <div class="legend after-bar rise d10">
        ${status.map(([label, count, pct, color]) => `
          <span><i class="dot s18 c-${color}"></i><span>${label} <b>${count}</b> · ${pct}%</span></span>`).join('')}
      </div>

      <p class="note-line rise d11">355 completed tests (passed or failed) out of 370 total cases.</p>
    `
  });
}

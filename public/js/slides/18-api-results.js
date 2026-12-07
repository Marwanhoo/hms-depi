/* 18 · API Test Execution Results */
{
  const { Slide, Glow, KpiRow, esc } = HMS;

  // Each row is one stacked pass / fail bar.
  const areas = [
    { label: 'Authentication',                pass: 17, fail: 2 },
    { label: 'Update Account & User Details', pass: 35, fail: 2 },
    { label: 'Account Creation & Deletion',   pass: 69, fail: 13 },
    { label: 'Search Products',               pass: 20, fail: 3 },
    { label: 'Products & Brands',             pass: 22, fail: 1 }
  ];

  Slide({
    title: 'API Test Execution Results',
    glow: [Glow('br', 'mint')],
    notes: 'All 184 API test cases were executed: 163 passed and 21 failed, an 88.6% pass rate. Account creation and deletion had the most failures, 13.',

    body: `
      <div class="label c-sky rise">API Testing · Results</div>
      <h2 class="h2 rise d1">API Test Execution Results</h2>

      ${KpiRow([
        { value: '184',   caption: 'Total test cases', count: true },
        { value: '88.6%', caption: 'Pass rate · 163 passed, 21 failed' },
        { value: '100%',  caption: 'Completion rate', count: true }
      ])}

      <div class="legend before-bars rise d5">
        <span><i class="dot s18 c-mint"></i><span>Passed</span></span>
        <span><i class="dot s18 c-crim"></i><span>Failed</span></span>
      </div>

      <div class="bars">
        ${areas.map((a, i) => {
          const passPct = Math.round((a.pass / (a.pass + a.fail)) * 1000) / 10;
          const failPct = Math.round((100 - passPct) * 10) / 10;
          const delay = 420 + i * 70;
          return `
            <div class="bar-row rise" style="--d:${delay - 120}ms">
              <div class="bar-label">${esc(a.label)}</div>
              <div class="stack grow" style="--d:${delay}ms">
                <i class="c-mint" style="width:${passPct}%"></i>
                <i class="c-crim" style="width:${failPct}%"></i>
              </div>
              <div class="bar-note">${a.pass} passed · ${a.fail} failed</div>
            </div>`;
        }).join('')}
      </div>

      <p class="note-line tight rise d14">Source: API test case workbook</p>
    `
  });
}

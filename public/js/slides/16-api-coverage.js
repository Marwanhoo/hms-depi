/* 16 · API Test Coverage */
{
  const { Slide, Glow, KpiRow, BarChart } = HMS;

  Slide({
    title: 'API Test Coverage',
    glow: [Glow('bl', 'teal')],
    notes: 'We wrote 184 API test cases across five functional areas and four HTTP methods. Account creation and deletion, owned by Toqa, had the most: 82.',

    body: `
      <div class="label c-sky rise">API Testing · Automation Exercise</div>
      <h2 class="h2 rise d1">API Test Coverage</h2>

      ${KpiRow([
        { value: '184', caption: 'Test cases', count: true, mint: true },
        { value: '05',  caption: 'Functional areas' },
        { value: '04',  caption: 'HTTP methods' }
      ])}

      <div class="label chart-label rise d5">Test cases by functional area · owner</div>
      ${BarChart([
        { label: 'Authentication',                note: '· Alaa',   value: 19, color: 'sky' },
        { label: 'Update Account & User Details', note: '· Esraa',  value: 37, color: 'lav' },
        { label: 'Account Creation & Deletion',   note: '· Toqa',   value: 82, color: 'mint' },
        { label: 'Search Products',               note: '· Shaza',  value: 23, color: 'crim' },
        { label: 'Products & Brands',             note: '· Madiha', value: 23, color: 'sky' }
      ])}
    `
  });
}

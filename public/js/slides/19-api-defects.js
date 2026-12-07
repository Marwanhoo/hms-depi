/* 19 · API Defect Analysis   (4 click-to-reveal findings) */
{
  const { Slide, Glow, BarChart, esc } = HMS;

  const priority = [
    { value: 2,  caption: 'High priority',   color: 'crim' },
    { value: 10, caption: 'Medium priority', color: 'lav' },
    { value: 9,  caption: 'Low priority',    color: 'sky' }
  ];

  // Revealed one per click, in this order.
  const findings = [
    { tag: 'Authentication',     color: 'sky',  text: 'Unexpected response code when email is empty.' },
    { tag: 'Account Management', color: 'lav',  text: 'Potential input validation and account data handling issues.' },
    { tag: 'Search Products',    color: 'mint', text: 'Unexpected handling of malformed parameter names.' },
    { tag: 'Products & Brands',  color: 'crim', text: 'Unexpected Content-Type response header.' }
  ];

  Slide({
    title: 'API Defect Analysis',
    glow: [Glow('tc', 'crimson')],
    notes: 'We reported 21 API defects: 2 high, 10 medium and 9 low priority. Account creation and deletion had 13 of them. Click to reveal the key findings.',

    body: `
      <div class="label c-sky rise">API Testing · Defects</div>
      <h2 class="h2 rise d1">API Defect Analysis</h2>

      <div class="split">
        <div class="split-left">
          <div class="tiles">
            ${priority.map((p, i) => `
              <div class="tile c-${p.color} rise d${i + 2}">
                <div class="tile-num" data-count>${p.value}</div>
                <div class="tile-cap">${esc(p.caption)}</div>
              </div>`).join('')}
          </div>

          <div class="label chart-label rise d6">21 reported defects · by functional area</div>
          ${BarChart([
            { label: 'Authentication',                     value: 2,  color: 'sky' },
            { label: 'Update Account & User Details',      value: 2,  color: 'sky' },
            { label: 'Account Creation & Deletion · most', value: 13, color: 'crim' },
            { label: 'Search Products',                    value: 3,  color: 'sky' },
            { label: 'Products & Brands',                  value: 1,  color: 'sky' }
          ], { labelWidth: 430, delay: 450 })}
        </div>

        <div class="split-right">
          <div class="label chart-label rise d6">Key findings · click to reveal</div>
          <div class="findings">
            ${findings.map((f) => `
              <div class="finding frag c-${f.color}">
                <div class="label">${esc(f.tag)}</div>
                ${esc(f.text)}
              </div>`).join('')}
          </div>
        </div>
      </div>
    `
  });
}

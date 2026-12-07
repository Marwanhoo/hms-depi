/* 07 · Testing Scope & Strategy */
{
  const { Slide, Glow, esc, pad2 } = HMS;

  const inScope = [
    'Manual Functional Testing',
    'REST API & UI Automation Testing',
    'Positive, Negative, Boundary & Edge Cases',
    'Role-Based Access Validation',
    'Defect Reporting'
  ];

  const outOfScope = [
    'Dedicated Regression Testing',
    'Performance & Load Testing',
    'Cross-Browser Testing',
    'BDD / Cucumber',
    'CI/CD Integration'
  ];

  // "\n" is the line break inside each small card.
  const stlc = [
    ['sky',  'Requirement\nAnalysis'],
    ['lav',  'Test\nPlanning'],
    ['mint', 'Test Case\nDevelopment'],
    ['crim', 'Test Environment\nSetup'],
    ['sky',  'Test\nExecution'],
    ['lav',  'Test Cycle\nClosure']
  ];

  Slide({
    title: 'Testing Scope & Strategy',
    glow: [Glow('mr', 'lavender')],
    notes: 'In scope: manual functional testing, REST API and UI automation, positive, negative, boundary and edge cases, role-based access, and defect reporting. Regression, performance, cross-browser, BDD and CI/CD were out of the executed scope. We followed the six phases of the software testing life cycle.',

    body: `
      <h2 class="h2 rise">Testing Scope &amp; Strategy</h2>

      <div class="scope-grid">
        <div class="card c-mint rise d2">
          <div class="label">In Scope</div>
          <div class="dot-list">
            ${inScope.map((item) => `<div><i class="dot"></i><span>${esc(item)}</span></div>`).join('')}
          </div>
        </div>

        <div class="card rise d4">
          <div class="label c-crim">Out of Executed Scope</div>
          <div class="dot-list soft c-grey">
            ${outOfScope.map((item) => `<div><i class="dot"></i><span>${esc(item)}</span></div>`).join('')}
          </div>
        </div>
      </div>

      <div class="label c-sky stlc-label rise d6">Software Testing Life Cycle (STLC)</div>
      <div class="stlc">
        ${stlc.map(([color, name], i) => `
          ${i ? `<span class="sep rise d${i + 7}">›</span>` : ''}
          <div class="stlc-card c-${color} rise d${i + 7}">
            <div class="stlc-num">${pad2(i + 1)}</div>
            <div class="stlc-name">${esc(name)}</div>
          </div>`).join('')}
      </div>
    `
  });
}

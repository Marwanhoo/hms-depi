/* 14 · Defect Analysis & Key Findings   (4 click-to-reveal findings) */
{
  const { Slide, Glow, BarChart, esc } = HMS;

  const severity = [
    { value: 2,  caption: 'Critical', color: 'pink' },
    { value: 27, caption: 'High',     color: 'crim' },
    { value: 47, caption: 'Medium',   color: 'lav' },
    { value: 11, caption: 'Low',      color: 'sky' }
  ];

  // Revealed one per click, in this order.
  const findings = [
    { tag: 'Critical · Doctors',     color: 'pink', text: 'Prescription and medical note functionality unavailable.' },
    { tag: 'High · Authentication',  color: 'crim', text: 'Google OAuth failure — Error 401.' },
    { tag: 'High · Appointments',    color: 'crim', text: 'Conflicting appointments for the same patient.' },
    { tag: 'High · Billing',         color: 'crim', text: 'Revenue not updated after invoice payment.' }
  ];

  Slide({
    title: 'Defect Analysis & Key Findings',
    glow: [Glow('bl', 'crimson')],
    notes: 'We reported 87 defects: 2 critical, 27 high, 47 medium and 11 low. Billing had the most, then Doctors. Click to reveal each key finding, starting with the critical one: prescriptions and medical notes are unavailable for doctors.',

    body: `
      <div class="label c-lav rise">Manual Testing · Defects</div>
      <h2 class="h2 rise d1">Defect Analysis &amp; Key Findings</h2>

      <div class="split">
        <div class="split-left">
          <div class="tiles">
            ${severity.map((s, i) => `
              <div class="tile c-${s.color} rise d${i + 2}">
                <div class="tile-num" data-count>${s.value}</div>
                <div class="tile-cap">${esc(s.caption)}</div>
              </div>`).join('')}
          </div>

          <div class="label chart-label rise d6">87 reported defects · by module</div>
          ${BarChart([
            { label: 'Authentication',  value: 7,  color: 'sky' },
            { label: 'Patients',        value: 14, color: 'sky' },
            { label: 'Admissions',      value: 14, color: 'sky' },
            { label: 'Doctors',         value: 20, color: 'sky' },
            { label: 'Appointments',    value: 9,  color: 'sky' },
            { label: 'Billing · most',  value: 23, color: 'crim' }
          ], { labelWidth: 240, delay: 450 })}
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

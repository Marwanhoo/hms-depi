/* 24 · Automation Test Coverage */
{
  const { Slide, Glow, KpiRow, BarChart } = HMS;

  Slide({
    title: 'Automation Test Coverage',
    glow: [Glow('tc', 'teal')],
    notes: 'We automated 24 tests: 9 core tests built together, plus 3 for each of the five business modules. All run as the admin role in Chrome, with positive and negative scenarios.',

    body: `
      <div class="label c-mint rise">UI Automation · Coverage</div>
      <h2 class="h2 rise d1">Automation Test Coverage</h2>

      ${KpiRow([
        { value: '24', caption: 'Automated tests', count: true },
        { value: '05', caption: 'Business modules' },
        { value: '09', caption: 'Core tests' }
      ])}

      <div class="label chart-label rise d5">Tests by module · Admin role • Google Chrome • Positive &amp; negative scenarios</div>
      ${BarChart([
        { label: 'Core Framework & Core Tests', note: '· Team',   value: 9, color: 'crim' },
        { label: 'Doctors',                     note: '· Alaa',   value: 3, color: 'sky' },
        { label: 'Patients',                    note: '· Esraa',  value: 3, color: 'lav' },
        { label: 'Admissions',                  note: '· Toqa',   value: 3, color: 'mint' },
        { label: 'Billing',                     note: '· Shaza',  value: 3, color: 'sky' },
        { label: 'Appointments',                note: '· Madiha', value: 3, color: 'lav' }
      ])}
    `
  });
}

/* 11 · Manual Test Coverage */
{
  const { Slide, Glow, KpiRow, BarChart } = HMS;

  Slide({
    title: 'Manual Test Coverage',
    glow: [Glow('br', 'lavender')],
    notes: 'We wrote 370 manual test cases across six functional areas and three user roles: admin, doctor and receptionist. Authentication and user administration had the most, with 79.',

    body: `
      <div class="label c-lav rise">Manual Testing · HMS</div>
      <h2 class="h2 rise d1">Manual Test Coverage</h2>

      ${KpiRow([
        { value: '370', caption: 'Test cases', count: true, mint: true },
        { value: '06',  caption: 'Functional areas' },
        { value: '03',  caption: 'User roles' }
      ])}

      <div class="label chart-label rise d5">Test cases by functional area · roles: Admin • Doctor • Receptionist</div>
      ${BarChart([
        { label: 'Authentication & User Administration', value: 79, color: 'sky' },
        { label: 'Patients',                             value: 50, color: 'lav' },
        { label: 'Admissions',                           value: 59, color: 'mint' },
        { label: 'Doctors',                              value: 67, color: 'crim' },
        { label: 'Appointments',                         value: 41, color: 'sky' },
        { label: 'Billing',                              value: 74, color: 'lav' }
      ])}
    `
  });
}

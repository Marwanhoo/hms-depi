/* 09 · Team Members & Responsibilities */
{
  const { Slide, Glow, esc } = HMS;

  const members = [
    { initials: 'EF', color: 'lav',  name: 'Esraa Fathy Abdullah Saleh',      hms: 'Patients',     api: 'Update Account & User Account Details' },
    { initials: 'MM', color: 'mint', name: 'Madiha Mahmoud Aboelaez Mahmoud', hms: 'Appointments', api: 'Products & Brands' },
    { initials: 'SR', color: 'crim', name: 'Shaza Rabee Mohamed Mohamed',     hms: 'Billing',      api: 'Search Products' },
    { initials: 'TA', color: 'pink', name: 'Toqa Adel Mohamed Mohamed',       hms: 'Admissions',   api: 'Account Creation & Deletion' }
  ];

  Slide({
    title: 'Team Members & Responsibilities',
    glow: [Glow('tr', 'lavender')],
    notes: 'Alaa led the team as test lead and scrum master, and owned Doctors and the Authentication API. Esraa, Madiha, Shaza and Toqa each owned one HMS module and one API area. The core framework, project skeleton and core tests were shared.',

    body: `
      <h2 class="h2 rise">Team Members &amp; Responsibilities</h2>

      <div class="card leader c-sky rise d2">
        <div class="avatar lg">AS</div>
        <div>
          <div class="label">Team Leader · Test Lead · Scrum Master</div>
          <h3 class="h3">Alaa Ahmed Abdelghany Shehata</h3>
          <p>Project Coordination • Doctors • Authentication API • Final Integration</p>
        </div>
      </div>

      <div class="members">
        ${members.map((m, i) => `
          <div class="card member c-${m.color} rise d${i + 4}">
            <div class="avatar">${esc(m.initials)}</div>
            <h3 class="h3">${esc(m.name)}</h3>
            <div><b>HMS:</b> ${esc(m.hms)}</div>
            <div><b>API:</b> ${esc(m.api)}</div>
          </div>`).join('')}
      </div>

      <p class="shared-note rise d9"><b>Shared ownership:</b> Core Framework • Project Skeleton • Core Tests</p>
    `
  });
}

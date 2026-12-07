/* 09 · Team Members & Responsibilities */
{
  const { Slide, Glow, photos, esc } = HMS;

  // `photo` comes from the list in js/components.js; without one the initials are shown.
  const leader = { initials: 'AS', name: 'Alaa Ahmed Abdelghany Shehata', photo: photos.alaa };

  const members = [
    { initials: 'EF', color: 'lav',  name: 'Esraa Fathy Abdullah Saleh',      photo: photos.esraa,  hms: 'Patients',     api: 'Update Account & User Account Details' },
    { initials: 'MM', color: 'mint', name: 'Madiha Mahmoud Aboelaez Mahmoud', photo: photos.madiha, hms: 'Appointments', api: 'Products & Brands' },
    { initials: 'SR', color: 'crim', name: 'Shaza Rabee Mohamed Mohamed',     photo: photos.shaza,  hms: 'Billing',      api: 'Search Products' },
    { initials: 'TA', color: 'pink', name: 'Toqa Adel Mohamed Mohamed',       photo: photos.toqa,   hms: 'Admissions',   api: 'Account Creation & Deletion' }
  ];

  const face = (m) => m.photo ? `<img src="${m.photo}" alt="${esc(m.name)}">` : esc(m.initials);

  Slide({
    title: 'Team Members & Responsibilities',
    glow: [Glow('tr', 'lavender')],

    body: `
      <h2 class="h2 rise">Team Members &amp; Responsibilities</h2>

      <div class="card leader c-sky rise d2">
        <div class="avatar lg pop" style="--d:260ms">${face(leader)}</div>
        <div>
          <div class="label">Team Leader · Test Lead · Scrum Master</div>
          <h3 class="h3">${esc(leader.name)}</h3>
          <p>Project Coordination • Doctors • Authentication API • Final Integration</p>
        </div>
      </div>

      <div class="members">
        ${members.map((m, i) => `
          <div class="card member c-${m.color} rise d${i + 4}">
            <div class="avatar pop" style="--d:${(i + 4) * 50 + 170}ms">${face(m)}</div>
            <h3 class="h3">${esc(m.name)}</h3>
            <div><b>HMS:</b> ${esc(m.hms)}</div>
            <div><b>API:</b> ${esc(m.api)}</div>
          </div>`).join('')}
      </div>

      <p class="shared-note rise d9"><b>Shared ownership:</b> Core Framework • Project Skeleton • Core Tests</p>
    `
  });
}

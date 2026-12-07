/* 03 · Project Overview */
{
  const { Slide, Glow } = HMS;

  Slide({
    title: 'Project Overview',
    glow: [Glow('br', 'teal')],
    notes: 'We tested two systems. The Hospital Management System is a web application covering users, patients, admissions, doctors, appointments and billing; we tested it manually and with UI automation. Automation Exercise is an e-commerce practice platform whose REST API we tested.',

    body: `
      <h2 class="h2 rise">Project Overview</h2>

      <div class="sys-grid">
        <div class="card sys c-sky rise d2">
          <span class="pill">SYSTEM 01 · WEB APP</span>
          <h3 class="h3">Hospital Management System (HMS)</h3>
          <p>A web-based application designed to manage hospital operations.</p>
          <ul>
            <li>Authentication &amp; User Management</li>
            <li>Patients &amp; Admissions</li>
            <li>Doctors &amp; Appointments</li>
            <li>Billing Management</li>
          </ul>
          <div class="spacer"></div>
          <div class="sys-foot">
            <span class="t-muted">Tested with</span>
            <span class="label">Manual &amp; UI Automation</span>
          </div>
        </div>

        <div class="card sys c-lav rise d4">
          <span class="pill">SYSTEM 02 · REST API</span>
          <h3 class="h3">Automation Exercise</h3>
          <p>An e-commerce practice platform providing REST API endpoints for software testing.</p>
          <ul>
            <li>Authentication</li>
            <li>Account Management</li>
            <li>Products &amp; Brands</li>
            <li>Product Search</li>
          </ul>
          <div class="spacer"></div>
          <div class="sys-foot">
            <span class="t-muted">Tested with</span>
            <span class="label">API Testing</span>
          </div>
        </div>
      </div>
    `
  });
}

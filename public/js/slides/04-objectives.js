/* 04 · Project Objectives */
{
  const { Slide, Glow, esc, pad2 } = HMS;

  const objectives = [
    { color: 'sky',  title: 'Functional Validation', text: 'Verify core business workflows and system functionality.' },
    { color: 'lav',  title: 'Quality Assessment',    text: 'Identify defects, validation gaps and business rule violations.' },
    { color: 'mint', title: 'API Validation',        text: 'Validate API responses, status codes and error handling.' },
    { color: 'crim', title: 'Test Automation',       text: 'Develop a reusable and maintainable UI automation framework.' },
    { color: 'sky',  title: 'Test Reporting',        text: 'Provide measurable results and actionable recommendations.' },
    { color: 'lav',  title: 'Agile Collaboration',   text: 'Apply sprint planning, task tracking and team coordination.' }
  ];

  Slide({
    title: 'Project Objectives',
    glow: [Glow('tc', 'mint')],
    notes: 'Our six objectives: validate functionality, assess quality, validate the API, build a reusable automation framework, report measurable results, and work in an agile way as a team.',

    body: `
      <h2 class="h2 rise">Project Objectives</h2>

      <div class="objectives">
        ${objectives.map((o, i) => `
          <div class="card c-${o.color} rise d${i + 2}">
            <div class="dot-head">
              <i class="dot s22"></i>
              <span class="label">Objective ${pad2(i + 1)}</span>
            </div>
            <h3 class="h3">${esc(o.title)}</h3>
            <p>${esc(o.text)}</p>
          </div>`).join('')}
      </div>
    `
  });
}

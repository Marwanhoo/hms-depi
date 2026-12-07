/* 08 · Tools & Testing Environment */
{
  const { Slide, Glow, esc } = HMS;

  // 4 columns × 3 rows, filled left-to-right.
  const tools = [
    ['sky',  'Jira',               'Project & Task Tracking'],
    ['sky',  'Microsoft Excel',    'Test Cases & Defect Reports'],
    ['lav',  'Postman',            'API Testing'],
    ['mint', 'Selenium WebDriver', 'UI Automation'],
    ['mint', 'Java 17',            'Programming Language'],
    ['mint', 'TestNG',             'Execution & Assertions'],
    ['mint', 'Apache Maven',       'Build & Dependencies'],
    ['mint', 'IntelliJ IDEA',      'Automation Development'],
    ['crim', 'Git & GitHub',       'Version Control'],
    ['crim', 'Docker Desktop',     'Local Application Environment'],
    ['crim', 'Google Chrome',      'Test Execution Browser'],
    ['crim', 'PostgreSQL',         'HMS Database Environment']
  ];

  Slide({
    title: 'Tools & Testing Environment',
    glow: [Glow('bl', 'teal')],
    notes: 'Our toolset: Jira and Excel for tracking and documentation, Postman for API testing, and Selenium WebDriver with Java 17, TestNG, Maven and IntelliJ for automation. Git and GitHub for version control, Docker Desktop and PostgreSQL to run HMS locally on localhost:5173, and Chrome as the test browser. Automation Exercise was tested online.',

    body: `
      <h2 class="h2 rise">Tools &amp; Testing Environment</h2>

      <div class="tools">
        ${tools.map(([color, name, role], i) => `
          <div class="tool c-${color} rise d${i + 1}">
            <div class="tool-name"><i class="dot"></i><span>${esc(name)}</span></div>
            <div class="tool-role">${esc(role)}</div>
          </div>`).join('')}
      </div>

      <div class="env-pills">
        <span class="pill c-mint pop d14">LOCAL · HMS — localhost:5173</span>
        <span class="pill c-sky pop d15">ONLINE · Automation Exercise</span>
      </div>
    `
  });
}

/* 02 · Agenda */
{
  const { Slide, Glow, esc, pad2 } = HMS;

  // [number-pill colour, title] — numbered automatically, flowing top-to-bottom in 3 columns.
  const agenda = [
    ['sky',  'Project Overview & Objectives'],
    ['sky',  'Project Video Demo'],
    ['sky',  'Project Roadmap & Sprint Planning'],
    ['sky',  'Testing Scope & Strategy'],
    ['sky',  'Tools & Testing Environment'],
    ['sky',  'Team Members & Responsibilities'],
    ['lav',  'Manual Testing'],
    ['lav',  'API Testing'],
    ['lav',  'UI Automation Testing'],
    ['mint', 'Test Results & Defect Analysis'],
    ['crim', 'Challenges & Lessons Learned'],
    ['crim', 'Conclusion & Recommendations'],
    ['crim', 'Q&A']
  ];

  Slide({
    title: 'Agenda',
    glow: [Glow('tl', 'lavender')],
    notes: 'Here is our roadmap for today: the project and team first, then manual, API and UI automation testing, then results, lessons learned and Q&A.',

    body: `
      <h2 class="h2 rise">Agenda</h2>
      <div class="agenda">
        ${agenda.map(([color, title], i) => `
          <div class="agenda-item rise d${i + 1}">
            <span class="agenda-num c-${color}">${pad2(i + 1)}</span>
            <span>${esc(title)}</span>
          </div>`).join('')}
      </div>
    `
  });
}

/* 27 · Project Tracking with Jira
   Four screenshots of the team's Jira space arranged around a "+":
   the cross draws itself from the centre, then each picture flies in from its
   own corner and its label follows. To swap a picture, replace the file in
   public/assets/ (keep the name). */
{
  const { Slide, Glow, esc } = HMS;

  // Reading order: top-left, top-right, bottom-left, bottom-right.
  const shots = [
    { src: 'assets/jira-status.jpg',    label: 'Status',    color: 'sky',  alt: 'Jira summary: 25 work items, 23 done, 2 in progress' },
    { src: 'assets/jira-sprints.jpg',   label: 'Sprints',   color: 'lav',  alt: 'Jira timeline with the five sprint work items' },
    { src: 'assets/jira-assignees.jpg', label: 'Assignees', color: 'mint', alt: 'Jira work-item list with assignees' },
    { src: 'assets/jira-tasks.jpg',     label: 'Tasks',     color: 'crim', alt: 'Jira work-item list with status and priority' }
  ];

  const FIRST = 450;   // ms: when the first picture takes off
  const STEP = 150;    // ms between pictures

  Slide({
    title: 'Project Tracking with Jira',
    glow: [Glow('tc', 'teal')],

    body: `
      <div class="label c-sky rise">Collaboration · Jira</div>
      <h2 class="h2 rise d1">Project Tracking with Jira</h2>

      <div class="jira-wrap">
        <div class="jira-board rise d2">
          <i class="jira-cross-h grow" style="--d:300ms; --t:.6s"></i>
          <i class="jira-cross-v grow-y" style="--d:300ms; --t:.6s"></i>

          ${shots.map((s, i) => {
            const right = i % 2 === 1, bottom = i >= 2;
            return `
              <figure class="jira-pane ${right ? 'right' : 'left'} c-${s.color} fly"
                      style="--fx:${right ? 70 : -70}px; --fy:${bottom ? 50 : -50}px; --d:${FIRST + i * STEP}ms">
                <img src="${s.src}" alt="${esc(s.alt)}">
              </figure>`;
          }).join('')}
        </div>

        ${shots.map((s, i) => {
          const right = i % 2 === 1, bottom = i >= 2;
          return `
            <div class="jira-tag ${right ? 'right' : 'left'} ${bottom ? 'bottom' : 'top'} label c-${s.color} rise"
                 style="--d:${FIRST + i * STEP + 250}ms">${esc(s.label)}</div>`;
        }).join('')}
      </div>
    `,

    overlay: `
      <div class="jira-chip pop d2">
        <img src="assets/jira-logo.png" alt="Jira">
      </div>
    `
  });
}

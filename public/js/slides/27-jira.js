/* 27 · Project Tracking with Jira
   Drop a screenshot at  public/assets/jira-board.png  and it replaces the
   dashed placeholder automatically. */
{
  const { Slide, Glow } = HMS;

  const SCREENSHOT = 'assets/jira-board.png';

  Slide({
    title: 'Project Tracking with Jira',
    glow: [Glow('tc', 'teal')],
    notes: 'PLACEHOLDER: add a screenshot of the team’s Jira board here. We tracked sprints, tasks, assignees and status in Jira throughout the project.',

    body: `
      <div class="label c-sky rise">Collaboration · Jira</div>
      <h2 class="h2 rise d1">Project Tracking with Jira</h2>

      <div class="shot-frame rise d3">
        <img alt="Jira board">
        <span class="pill c-sky">SCREENSHOT</span>
        <div class="lead">[ Jira board screenshot goes here ]</div>
        <div class="t-muted">Sprints • Tasks • Assignees • Status</div>
      </div>
    `,

    overlay: `
      <div class="jira-chip pop d2">
        <img src="assets/jira-logo.png" alt="Jira">
      </div>
    `,

    onEnter(slide) {
      const frame = slide.querySelector('.shot-frame');
      HMS.hasImage(SCREENSHOT).then((found) => {
        if (!found || !frame.isConnected) return;
        frame.querySelector('img').src = SCREENSHOT;
        frame.classList.add('has-shot');
      });
    }
  });
}

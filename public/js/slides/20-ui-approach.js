/* 20 · UI Automation Testing Approach */
{
  const { Slide, Glow, StepCards } = HMS;

  Slide({
    title: 'UI Automation Testing Approach',
    glow: [Glow('mr', 'teal')],

    body: `
      <div class="label c-mint rise">UI Automation · HMS</div>
      <h2 class="h2 rise d1">UI Automation Testing Approach</h2>

      ${StepCards([
        { title: 'Scenario Selection',    text: 'Select essential and repeatable functional scenarios.' },
        { title: 'Collaborative Design',  text: 'Agree on a shared architecture through team brainstorming.' },
        { title: 'Framework Development', text: 'Build a reusable project skeleton using POM.' },
        { title: 'Module Implementation', text: 'Develop scripts for assigned modules.' },
        { title: 'Integration',           text: 'Combine contributions into a unified suite.' },
        { title: 'Execution & Reporting', text: 'Execute the suite and analyze results.' }
      ])}
    `
  });
}

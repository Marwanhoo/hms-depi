/* 10 · Manual Testing Approach */
{
  const { Slide, Glow, StepCards } = HMS;

  Slide({
    title: 'Manual Testing Approach',
    glow: [Glow('tl', 'teal')],
    notes: 'Our manual approach: assess the system, design test cases, then run positive, negative, boundary and edge-case, and role-based tests.',

    body: `
      <div class="label c-lav rise">Manual Testing · HMS</div>
      <h2 class="h2 rise d1">Manual Testing Approach</h2>

      ${StepCards([
        { title: 'System Assessment',     text: 'Understand workflows, features and business rules.' },
        { title: 'Test Case Design',      text: 'Define steps, test data and expected results.' },
        { title: 'Positive Testing',      text: 'Validate expected functionality with valid inputs.' },
        { title: 'Negative Testing',      text: 'Evaluate invalid inputs and error handling.' },
        { title: 'Boundary & Edge Cases', text: 'Identify limitations and unexpected behavior.' },
        { title: 'Role-Based Testing',    text: 'Validate functionality and access across roles.' }
      ])}
    `
  });
}

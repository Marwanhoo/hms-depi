/* 15 · API Testing Approach */
{
  const { Slide, Glow, StepCards } = HMS;

  Slide({
    title: 'API Testing Approach',
    glow: [Glow('tr', 'crimson')],
    notes: 'For the API we analysed each endpoint, designed valid, invalid and boundary cases, executed them in Postman, validated codes, bodies and headers, checked error handling and reported defects. We covered GET, POST, PUT and DELETE. Outputs: API test cases, bug reports and a Postman collection.',

    body: `
      <div class="label c-sky rise">API Testing · Automation Exercise</div>
      <h2 class="h2 rise d1">API Testing Approach</h2>

      ${StepCards([
        { title: 'Endpoint Analysis',   text: 'Identify endpoints, HTTP methods and required parameters.' },
        { title: 'Test Case Design',    text: 'Prepare valid, invalid and boundary scenarios.' },
        { title: 'Request Execution',   text: 'Execute API requests using Postman.' },
        { title: 'Response Validation', text: 'Validate response codes, body, headers and returned data.' },
        { title: 'Error Handling',      text: 'Evaluate missing parameters and invalid inputs.' },
        { title: 'Defect Reporting',    text: 'Document discrepancies with supporting evidence.' }
      ], { tight: true })}

      <p class="outputs rise d9"><b>Outputs:</b> API Test Cases • Bug Reports • Postman Collection</p>
    `,

    overlay: `
      <div class="methods">
        <span class="pill c-sky pop d3">GET</span>
        <span class="pill c-mint pop d4">POST</span>
        <span class="pill c-crim pop d5">PUT</span>
        <span class="pill c-pink pop d6">DELETE</span>
      </div>
    `
  });
}

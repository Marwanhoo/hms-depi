/* 23 · Project Structure & Skeleton */
{
  const { Slide, Glow, esc } = HMS;

  const folders = ['Base Classes', 'Driver Management', 'Page Objects', 'Test Classes', 'Utilities & Listeners', 'Test Resources'];
  const files = ['pom.xml', 'testng.xml', 'config.properties'];

  const traits = [
    { color: 'sky',  title: 'Modularity',      text: 'Independent module implementation' },
    { color: 'lav',  title: 'Reusability',     text: 'Shared base classes and utilities' },
    { color: 'mint', title: 'Maintainability', text: 'Separate test logic and page interactions' },
    { color: 'crim', title: 'Collaboration',   text: 'Consistent structure across contributions' }
  ];

  Slide({
    title: 'Project Structure & Skeleton',
    glow: [Glow('bl', 'lavender')],
    notes: 'This is the project skeleton: base classes, driver management, page objects, test classes, utilities and listeners, and test resources, plus pom.xml, testng.xml and config.properties. It gives us modularity, reusability, maintainability and a consistent structure for collaboration.',

    body: `
      <div class="label c-mint rise">UI Automation · Framework</div>
      <h2 class="h2 rise d1">Project Structure &amp; Skeleton</h2>

      <div class="split">
        <div class="tree rise d2">
          <div class="tree-root">HMS-Automation</div>
          ${folders.map((f) => `<div>› ${esc(f)}</div>`).join('')}
          ${files.map((f) => `<div class="tree-file">${esc(f)}</div>`).join('')}
        </div>

        <div class="split-right">
          <div class="traits">
            ${traits.map((t, i) => `
              <div class="card c-${t.color} rise d${i + 4}">
                <div class="dot-head"><i class="dot s22"></i><span class="label">${esc(t.title)}</span></div>
                <p>${esc(t.text)}</p>
              </div>`).join('')}
          </div>
        </div>
      </div>
    `
  });
}

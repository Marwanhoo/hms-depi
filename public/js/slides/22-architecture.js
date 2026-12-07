/* 22 · Automation Framework Architecture */
{
  const { Slide, Glow, Handwrite, esc } = HMS;

  // Listed top → bottom. They GROW bottom-up: L5 first, then every 150ms upward.
  const layers = [
    { id: 'L1', color: 'crim', width: 1103.68, title: 'TestNG Suite',                   sub: 'testng.xml' },
    { id: 'L2', color: 'mint', width: 1253.44, title: 'Test Layer',                     sub: 'Core tests and five business modules' },
    { id: 'L3', color: 'lav',  width: 1403.2,  title: 'Base Test & Page Object Layers', sub: 'BaseTest • AdminBaseTest • BasePage • Page classes' },
    { id: 'L4', color: 'sky',  width: 1569.6,  title: 'Shared Components',              sub: 'DriverFactory • ConfigReader • Listeners • Screenshots' },
    { id: 'L5', color: 'pink', width: 1736,    title: 'Selenium WebDriver',             sub: 'Google Chrome • Hospital Management System' }
  ];

  Slide({
    title: 'Automation Framework Architecture',
    glow: [Glow('tr', 'mint')],
    notes: 'The framework is layered. Selenium WebDriver drives Chrome against HMS at the bottom; shared components such as DriverFactory, ConfigReader, listeners and screenshots sit above it; then the base test and page object layers; then the test layer with core tests and five business modules; and the TestNG suite, testng.xml, runs it all.',

    body: `
      <div class="label c-mint rise">UI Automation · Framework</div>
      <h2 class="h2 rise d1">Automation Framework Architecture</h2>

      <div class="layers">
        ${layers.map((l, i) => `
          <div class="layer c-${l.color} grow" style="width:${l.width}px;--d:${200 + (layers.length - 1 - i) * 150}ms">
            <div class="layer-id">${l.id}</div>
            <div>
              <h3 class="h3">${esc(l.title)}</h3>
              <div class="layer-sub">${esc(l.sub)}</div>
            </div>
          </div>`).join('')}
      </div>
    `,

    overlay: `
      ${Handwrite('built bottom-up', { x: 1380, y: 330, size: 52, at: 1.8, dur: 0.8 })}
    `
  });
}

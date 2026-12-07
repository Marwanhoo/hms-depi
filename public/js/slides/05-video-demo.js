/* 05 · Project Video Demo
   Drop the recording at  public/assets/demo.mp4  and it replaces the placeholder
   automatically (click the video to play; the rest of the screen still means "next"). */
{
  const { Slide, Glow, Handwrite, PenPath } = HMS;

  const VIDEO = 'assets/demo.mp4';

  Slide({
    title: 'Project Video Demo',
    bg: 'deep',
    glow: [Glow('bc', 'mint')],
    notes: 'Play the project demo video here.',

    body: `
      <h2 class="h2 rise">Project Video Demo</h2>

      <div class="video-frame pop d2">
        <video controls playsinline preload="metadata"></video>
        <div class="video-ph">
          <svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true">
            <circle cx="64" cy="64" r="62" fill="#3EE6B4"/>
            <path d="M52 40l36 24-36 24z" fill="#1C1C1E"/>
          </svg>
          <div class="lead">[ Demo video goes here ]</div>
        </div>
      </div>
    `,

    overlay: `
      ${Handwrite('press play!', { x: 1540, y: 262, size: 54, at: 0.9, dur: 0.8 })}
      ${PenPath({
        x: 1440, y: 322, w: 130, h: 100,
        strokes: [
          { d: 'M120 12C88 8 58 24 46 54C40 70 40 80 44 92', at: 1.5, dur: 0.5 },
          { d: 'M30 80L44 94L58 80', at: 2.0, dur: 0.25 }
        ]
      })}
    `,

    onEnter(slide) {
      const frame = slide.querySelector('.video-frame');
      HMS.hasVideo(VIDEO).then((found) => {
        if (!found || !frame.isConnected) return;
        frame.querySelector('video').src = VIDEO + '#t=0.1';   // #t shows the first frame as poster
        frame.classList.add('has-video');
      });
    }
  });
}

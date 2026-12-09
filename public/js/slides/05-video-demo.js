/* 05 · Project Video Demo
   The recording lives at  public/assets/demo.mp4  — replace that file to change
   the video. If the file is missing, the "Demo video goes here" placeholder shows.

   How it appears: the frame takes the video's own shape, the picture comes into
   focus, then a big play button pops in with a soft pulse. Pressing it (or the
   video) plays from the very beginning; the frame glows while it is playing and
   the handwritten note steps aside. The rest of the screen still means "next". */
{
  const { Slide, Glow, Handwrite, PenPath } = HMS;

  const VIDEO = 'assets/demo.mp4';

  Slide({
    title: 'Project Video Demo',
    bg: 'deep',
    glow: [Glow('bc', 'mint')],

    body: `
      <h2 class="h2 rise">Project Video Demo</h2>

      <div class="video-frame pop d2">
        <video controls playsinline preload="metadata"></video>
        <div class="video-shade"></div>
        <button class="video-play" type="button" aria-label="Play the demo video">
          <svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true">
            <circle cx="64" cy="64" r="62" fill="#3EE6B4"/>
            <path d="M52 40l36 24-36 24z" fill="#1C1C1E"/>
          </svg>
        </button>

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
      const video = frame.querySelector('video');

      HMS.hasVideo(VIDEO).then((info) => {
        if (!info || !frame.isConnected) return;

        // Give the frame the video's own proportions: a bigger picture, no side bars.
        // (The frame is 1100px wide inside its border; the height may grow from 520 up to 640.)
        const ratio = info.width && info.height ? info.width / info.height : 1100 / 520;
        const height = Math.max(520, Math.min(640, Math.round(1100 / ratio)));
        frame.style.height = (height + 4) + 'px';

        video.src = VIDEO + '#t=0.001';      // the very first frame is the still picture
        frame.classList.add('has-video');
      });

      const setPlaying = (on) => {
        frame.classList.toggle('is-playing', on);
        slide.classList.toggle('video-playing', on);
      };
      video.addEventListener('play', () => setPlaying(true));
      video.addEventListener('pause', () => setPlaying(false));
      video.addEventListener('ended', () => setPlaying(false));

      frame.querySelector('.video-play').addEventListener('click', () => {
        video.play();
        video.focus();                        // Space then pauses / resumes the video
      });
    }
  });
}

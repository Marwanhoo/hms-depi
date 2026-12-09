/* 05 · Project Video Demo
   The recording lives at  public/assets/demo.mp4  — replace that file to change
   the video. If the file is missing, the "Demo video goes here" placeholder shows.

   How it appears: the frame is as large as the slide allows (1280 × 720 for a
   16:9 video) and takes the video's own shape, the picture comes into
   focus, then a big play button pops in with a soft pulse. Pressing it (or the
   video) plays from the very beginning; the frame glows while it is playing and
   the handwritten note steps aside. The rest of the screen still means "next". */
{
  const { Slide, Glow, Handwrite, PenPath } = HMS;

  const VIDEO = 'assets/demo.mp4';

  Slide({
    title: 'Project Video Demo',
    className: 's05',
    assets: [VIDEO],                 // downloaded in the background as soon as the deck opens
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
      ${Handwrite('press play!', { x: 1396, y: 80, size: 54, at: 0.9, dur: 0.8 })}
      ${PenPath({
        x: 1316, y: 140, w: 104, h: 80,
        strokes: [
          { d: 'M96 9.6C70.4 6.4 46.4 19.2 36.8 43.2C32 56 32 64 35.2 73.6', at: 1.5, dur: 0.5 },
          { d: 'M24 64L35.2 75.2L46.4 64', at: 2.0, dur: 0.25 }
        ]
      })}
    `,

    onEnter(slide) {
      const frame = slide.querySelector('.video-frame');
      const video = frame.querySelector('video');

      HMS.hasVideo(VIDEO).then((info) => {
        if (!info || !frame.isConnected) return;

        // Give the frame the video's own proportions, as large as fits (up to 1280 × 720
        // inside the border), so the picture fills it with no side bars.
        const ratio = info.width && info.height ? info.width / info.height : 16 / 9;
        const width = Math.round(Math.min(1280, 720 * ratio));
        frame.style.width = (width + 4) + 'px';
        frame.style.height = (Math.round(width / ratio) + 4) + 'px';

        show();
        frame.classList.add('has-video');
      });

      // Play from memory once the file has been downloaded (see preloadMedia in
      // components.js); until then, straight from the network.
      const show = () => {
        const url = HMS.asset(VIDEO);
        video.src = url === VIDEO ? VIDEO + '#t=0.001' : url;   // first frame = the still picture
      };
      video.addEventListener('loadedmetadata', () => {
        if (video.currentTime < 0.001) video.currentTime = 0.001;
      });
      HMS.mediaReady.then(() => {
        const untouched = video.paused && video.currentTime < 0.05;
        if (frame.isConnected && untouched && HMS.asset(VIDEO) !== VIDEO && video.src.indexOf('blob:') !== 0 &&
            frame.classList.contains('has-video')) show();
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

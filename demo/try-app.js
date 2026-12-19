// voicley.com: THE REAL APP IN THE TRY BOX (Roger, Sat 19 Dec 2026). The box at the top of
// the home page is the real Voicley web app, opened as app/?try=1: no sign-in, its own
// notes in this browser only, nothing synced (dictate-app lib/core/web_try_mode.dart).
//
// On a computer the app opens by itself once the page has loaded. On a touch screen (and on
// a connection that asks to save data) it opens on a tap, so a phone does not fetch the app
// for a visitor who only scrolls past; once open, "Done" lays a see-through cover over it so
// a finger can scroll the page again, and a tap on the cover goes back into the app.
(function () {
  const root = document.getElementById('tryapp');
  if (!root) return;
  const screen = root.querySelector('.try-screen');
  const cover = root.querySelector('.try-cover');
  const start = root.querySelector('.try-start');
  const done = root.querySelector('.try-done');
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  let frame = null;

  function open() {
    if (frame) return;
    cover.classList.add('loading');
    frame = document.createElement('iframe');
    frame.src = 'app/?try=1';
    frame.title = 'Voicley, the real app';
    frame.setAttribute('allow', 'microphone; autoplay; clipboard-write');
    frame.addEventListener('load', function () {
      // The page has arrived; the app draws its first screen a moment later.
      setTimeout(function () {
        cover.classList.remove('loading');
        cover.hidden = true;
        if (touch) root.classList.add('using');
      }, 600);
    });
    screen.append(frame);
  }

  start.addEventListener('click', open);
  cover.addEventListener('click', function (e) {
    if (cover.classList.contains('paused')) {
      cover.classList.remove('paused');
      cover.hidden = true;
      root.classList.add('using');
    } else if (e.target === cover) {
      open();
    }
  });
  done.addEventListener('click', function () {
    cover.hidden = false;
    cover.classList.add('paused');
    root.classList.remove('using');
  });

  if (!touch && !saveData) {
    if (document.readyState === 'complete') open();
    else window.addEventListener('load', open);
  }
})();

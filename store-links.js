// voicley.com: THE APP STORE BADGE SWITCHES ITSELF ON (Roger, Sat 19 Dec 2026: "add the ios
// button even though it doesn't go anywhere yet. update the site when it is available.").
//
// Until the iPhone app is public, the App Store badge is shown with "Coming soon" under it
// and goes nowhere. Every visit asks Apple's public app list (the iTunes lookup, which answers
// any web page) whether Voicley (Apple id 6792584173) is in the US App Store. The moment it
// is, the badge becomes a link to its App Store page and "Coming soon" goes away: no change
// to the site is needed on launch day. If Apple's list cannot be reached, nothing changes.
(function () {
  const spots = document.querySelectorAll('.appstore.soon[data-apple-id]');
  if (!spots.length) return;
  const id = spots[0].getAttribute('data-apple-id');
  fetch('https://itunes.apple.com/lookup?id=' + encodeURIComponent(id) + '&country=us')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.resultCount || !d.results || !d.results[0]) return;
      const url = d.results[0].trackViewUrl || ('https://apps.apple.com/us/app/id' + id);
      spots.forEach(function (spot) {
        const img = spot.querySelector('img');
        const a = document.createElement('a');
        a.href = url;
        a.className = 'appstore';
        img.alt = 'Download on the App Store';
        a.append(img);
        spot.replaceWith(a);
      });
    })
    .catch(function () { /* Apple's list is out of reach: the badge stays "Coming soon" */ });
})();

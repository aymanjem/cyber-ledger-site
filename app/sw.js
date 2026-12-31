// Cyber Ledger web app: keeps the app's own files on the device so it opens offline.
// Your data is not here; it stays in this browser's storage. Online services (Google, Firebase) are never cached.
var CACHE = 'cyberledger-1.31.0';
var FILES = ["AssetDetail.html", "Assets.html", "Dashboard.html", "Desktop.html", "Family.html", "FamilyHub.html", "FriendsHub.html", "Jobs.html", "Kwsp.html", "Login.html", "Main.html", "Parents.html", "Payroll.html", "Payslips.html", "SPayShare.html", "SafeHouse.html", "Setup.html", "Spaceship.html", "Staff.html", "StaffHub.html", "Summary.html", "Tabung.html", "Vault.html", "clcrypto.js", "fb.js", "index.html", "logo-airkelantan.png", "logo-coway.png", "logo-mae.png", "logo-maybank.png", "logo-ota.png", "logo-rytbank.png", "logo-setel.png", "logo-shopeepay.png", "logo-tnb.png", "logo-tngewallet.png", "qr.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('cyberledger-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Network first so updates show at once; the saved copy is used when offline.
  e.respondWith(fetch(e.request).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});

function play() {
  alert("🎉 مرحبا بك في لعبة Lo3bt Tounsi - By Bilel Mhair!");
}

// تسجيل Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(reg => console.log("Service Worker registered:", reg.scope))
    .catch(err => console.error("SW failed:", err));
}
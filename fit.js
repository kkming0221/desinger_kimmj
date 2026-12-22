/* lobby fits the first screen (830 = 780px stage + 50px of sky above it): zoom by whichever runs out first, height or width (phones are handled in CSS) */
(function fitLobby() {
  var root = document.documentElement, w = root.clientWidth || innerWidth, free = innerHeight - 90; /* 90 = top bar */
  var z = Math.max(.55, Math.min(free / 830, w < 1008 ? .6 : w / 1440, 1.2));
  root.style.setProperty("--fit", z.toFixed(4));
  root.style.setProperty("--sh", Math.round(Math.max(830 * z, Math.min(free, 830 * z * 1.3))) + "px");
  if (!fitLobby.on) { fitLobby.on = 1; addEventListener("resize", fitLobby); }
})();

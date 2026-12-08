// root javascript

// global init
function init() {
  supplementalBtns();
  triggerResponsive();
  import("/assets/js/semVer.js").then(({ webVersion }) => showVersion(webVersion));
  randomClr();
  cssChange(); // global css change
  viClock(); // js clock
  setInterval(viClock, 1000);
  start(); // per page
  // pwaInit(); // initialize PWA
}

// semVer.js (and combined functions for new notice suppressions past MINOR 5)
function showVersion(ver) {
  document.querySelector("#siteVersion").textContent = ver;
  
  const versionElement = document.querySelector("#siteVersion"),
    notifyButtons = document.querySelectorAll("span[newVersionNotifySuppressWhenPastMinor5]");

  if (!versionElement || notifyButtons.length === 0) return;

  const versionText = versionElement.textContent.trim(),
    versionParts = versionText.replace(/^v/, "").split(".");
  if (versionParts.length < 3) return;

  const minorVersion = versionParts[versionParts.length - 1];
  if (!/^\d+$/.test(minorVersion)) return;

  const minorNumber = Number.parseInt(minorVersion, 10),
    isPastMinor5 = minorNumber > 5;

  if (isPastMinor5) { notifyButtons.forEach((notifyButton) => notifyButton.remove()); }
}

// js clock code adapted from w3schools.com/js/tryit.asp?filename=tryjs_timing_clock
// with some improvisations to convert to am/pm format. initially used in G.Mgr's streams.
function viClock() {
  let tD = new Date(Date.now() + diffOffs(11));
  let hh = tD.getHours(),
    mm = addZero(tD.getMinutes());
  document.querySelector("#footTime").innerHTML = `${hr12(hh)}:${mm}${ampm(hh)}&ensp;&bull;&ensp;VIT (UTC +11)`;
}
function addZero(z) { return z < 10 ? `0${z}` : z; }
function diffOffs(tz) {
  let dt = new Date(),
    tzDiff = tz * 60 + dt.getTimezoneOffset();
  return tzDiff * 60 * 1000;
}
function hr12(hr) { return hr % 12 || 12; }
function ampm(ap) { return ap < 12 ? "am" : "pm"; }
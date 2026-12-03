function showMIT() {
  return document.body.insertAdjacentHTML("afterbegin", `
    <div id="mamaNyoDialog" onclick="{ document.querySelector('#mamaNyoDialog').remove(); }">
      <div style="width: 593.75px; height: 712.5px; background-color: #a31f34;" onclick="{ event.stopPropagation(); event.preventDefault(); }">
        <div class="MITtxt" style="padding: 47.5px 19px; text-align: left;">
          <h2>MIT License</h2>
          <br>
          <span style="display: block; font-style: italic">
            Copyright (c) 2020 #MamaNyoSquad
          </span>
          <br>
          <p>
            Permission is hereby granted, free of charge, to any person obtaining a copy
            of this software and associated documentation files (the "Software"), to deal
            in the Software without restriction, including without limitation the rights
            to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
            copies of the Software, and to permit persons to whom the Software is
            furnished to do so, subject to the following conditions:
          </p>
          <br>
          <p>
            The above copyright notice and this permission notice shall be included in all
            copies or substantial portions of the Software.
          </p>
          <br>
          <p>
            THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
            IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
            FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
            AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
            LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
            OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
            SOFTWARE.
          </p>
        </div>
      </div>
    </div>
  `);
}

function mobilePanelOpen() { return navPanel = document.querySelector("#mobile-navPanel").setAttribute("style", "transform: unset;"); }
function mobilePanelClose() { return navPanel = document.querySelector("#mobile-navPanel").setAttribute("style", "transform: translateY(-19rem);"); }

function supplementalBtns() {
  let suplRows = document.querySelectorAll(".btnOther");
  for (let b = 0; b < suplRows.length; b++) {
    suplRows[b].insertAdjacentHTML("beforeend", `
      <!-- <span class="material-symbols-rounded" title="#MamaNyoSquad celebrates 6th Inception Anniversary" onclick="{ ytVodDialog('en9ioABcos4', 'width: 950px; height: auto; aspect-ratio: 16 / 9;'); }">cake</span> -->
      <!-- <span class="material-symbols-rounded" title="See our election coverage" onclick="{ window.open('/MamaNyoVotesPH'); }">how_to_vote</span> -->
      <!-- <span class="material-symbols-rounded" title="Explore the Venus Vacation Collection" onclick="{ window.open('/VenusVacationCollection'); }">beach_access</span> -->
      <!-- <span class="material-symbols-rounded" title="Watch our simulcast of 「IXのDOAXVV」!" onclick="{ window.open('https://youtu.be/3xriL4vBC-Q'); }">celebration</span> -->
      <span class="material-symbols-rounded" title="Listen to PRISM's theme &quot;Stolen&quot;!" onclick="{ xvvDialog('music', 'fgXv8wMl3h0'); }">music_note</span>
      <span newVersionNotifySuppressWhenPastMinor5 class="material-symbols-rounded" title="All the moments from the G.Mgr's first playthrough to the latest, revealed in v20240518.24.0!!" onclick="{ xvvDialog('newver'); }">release_alert</span>
      <!-- <span class="material-symbols-rounded" title="Check out the newest event from DOAXVV!" onclick="{ xvvDialog('event', '${encodeURIComponent(`"gl", "event_gl_0834_261118_1_0_ec202c0fa7a63efbd517a7b8b29b9cc68d8ec2e4378dddec37c4c888668165f8_en"`)}'); }">celebration</span> -->
    `);
  }
}

function headingDialog(url) {
  return document.body.insertAdjacentHTML("afterbegin", `
    <div id="mamaNyoDialog" onclick="{ document.querySelector('#mamaNyoDialog').remove(); }">
      <div style="width: 475px; height: 712.5px;" onclick="{ event.stopPropagation(); }">
        <iframe id="headingDialog" src="${url}"></iframe>
      </div>
    </div>
  `);
}

function ytVodDialog(ytId, style) {
  return document.body.insertAdjacentHTML("afterbegin", `
    <div id="mamaNyoDialog" onclick="{ document.querySelector('#mamaNyoDialog').remove(); }">
      <div style="${style}" onclick="{ event.stopPropagation(); }">
        <iframe src="https://www.youtube-nocookie.com/embed/${ytId}?controls=0&rel=0&showinfo=0&modestbranding=1&playsinline=1" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
    </div>
  `);
}

function cssChange() { // comment all to cancel changes
  // document.querySelectorAll("header").forEach((hdr) => { hdr.setAttribute("style", "background: linear-gradient(#161224a0, #00000000);"); });
  document.querySelectorAll(".headerWideLogo").forEach((hWL) => {
    // hWL.style.backgroundImage = "url('/assets/images/logo/MamaNyo19/MamaNyo19_2026.png')";
  });
  document.querySelectorAll("img[headerMobileLogo]").forEach((hML) => {
    // hML.setAttribute("src", "https://play-lh.googleusercontent.com/vR0UGZVvqiD11tiKL1xNEGUSnZfqXxrT-OIuX0AvjVSbWM9TPAyYQXDaQ-BZ1AvQ9JPvFxr-OqeVc2bDrchQNw=s1024-rw");
    // hML.setAttribute("src", "/assets/images/logo/doaxvv/anniv/IXの_small.png");
  });
  // document.querySelectorAll("span[class^='material-symbols']:hover").forEach((mtBtn) => { mtBtn.setAttribute("style", "color: #c77a63 !important;"); });
}

function randomClr() {

  let clrs = [
    ["#a88255", "#ffffff", 200],
    ["#ffecc3", "#161224", 300],
    ["#f4a092", "#161224", 300],
    ["#c55e2c", "#ffffff", 200],
    ["#521969", "#ffffff", 200],
    ["#2a1d1d", "#ffffff", 200],
    ["#161224", "#ffffff", 200],
    ["#794627", "#ffffff", 200],
    ["#e50418", "#ffffff", 200],
    ["#fce693", "#161224", 300],
    ["#f0d2d4", "#161224", 300],
    ["#539471", "#ffffff", 200],
    ["#88361c", "#ffffff", 200],
    ["#d4bfe5", "#161224", 300],
    ["#4f325c", "#ffffff", 200],
    ["#a53623", "#ffffff", 200],
    ["#c1ae6b", "#161224", 300],
    ["#ffeae1", "#161224", 300],
    ["#ced6d1", "#161224", 300],
    ["#4c3e37", "#ffffff", 200],
    ["#15488a", "#ffffff", 200],
    ["#4d3b2e", "#ffffff", 200],
    ["#eda2ae", "#161224", 300],
    ["#dc919f", "#161224", 300],
    ["#fdd67a", "#161224", 300],
    ["#bda599", "#161224", 300],
    ["#5f3a59", "#ffffff", 200],
    ["#f8daa8", "#161224", 300],
    ["#bfbadf", "#161224", 300],
    ["#4a4f63", "#ffffff", 200],
    ["#b39b89", "#161224", 300],
    ["#a33b4f", "#ffffff", 200],
    ["#0066cc", "#ffffff", 200]
  ], rndClr = clrs[Math.floor(Math.random() * clrs.length)];

  // RANDOM PALETTE EVERY RELOAD, COMMENT IF EVENT-RELATED
  document.querySelector("footer").setAttribute("style", `background-color: ${rndClr[0]}; color: ${rndClr[1]};`);
  document.querySelectorAll("footer .footText").forEach((ftTxt) => { ftTxt.style.fontWeight = `${rndClr[2]}`; });

  // EVENT-RELATED FOOTER COLOR CHANGE, UNCOMMENT TO ACTIVATE (SEE clrs FOR REFERENCES)
  // document.querySelector("footer").setAttribute("style", `background-color: #161224; color: #ffffff;`);
  // document.querySelectorAll("footer .footText").forEach((ftTxt) => { ftTxt.style.fontWeight = `200`; });

}

function newVersionNotifySuppressWhenPastMinor5() {
  const versionElement = document.querySelector("#siteVersion");
  const notifyButtons = document.querySelectorAll("span[newVersionNotifySuppressWhenPastMinor5]");

  if (!versionElement || notifyButtons.length === 0) return;

  const versionText = versionElement.textContent.trim();
  const versionParts = versionText.replace(/^v/, "").split(".");
  if (versionParts.length < 3) return;

  const minorVersion = versionParts[versionParts.length - 1];
  if (!/^\d+$/.test(minorVersion)) return;

  const minorNumber = Number.parseInt(minorVersion, 10);
  const isPastMinor5 = minorNumber > 5;

  if (isPastMinor5) {
    notifyButtons.forEach((notifyButton) => notifyButton.remove());
  }
}
let clockTimer;

const clockWeekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  clockMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function clockUI() {
  const format = new URLSearchParams(window.location.search).get("format");
  if (format !== "12" && format !== "24") {
    window.location.replace("?format=12");
    return;
  }

  if (!clockTimer) {
    const toggle = document.querySelector("button[set12or24]");
    toggle.textContent = `Switch to ${format === "12" ? "24" : "12"}-hr format`;
    toggle.style.display = "block";
    toggle.onclick = () => window.location.replace(`?format=${format === "12" ? "24" : "12"}`);
    document.querySelector("span[yourTzFrmt]").textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  const viTime = new Date(Date.now() + diffOffs(11)),
    localTime = new Date();
  document.querySelector("p[venusIslandTime]").textContent = formatClockTime(viTime, format);
  document.querySelector("p[viDate]").textContent = formatClockDate(viTime);
  document.querySelector("p[yourTz]").textContent = formatClockTime(localTime, format);
  document.querySelector("p[yourTzDate]").textContent = formatClockDate(localTime);

  if (!clockTimer) clockTimer = setInterval(clockUI, 1000);
}

function formatClockTime(date, format) {
  const hour = date.getHours(),
    minutes = addZero(date.getMinutes()),
    seconds = addZero(date.getSeconds());
  return format === "24"
    ? `${addZero(hour)}:${minutes}:${seconds}`
    : `${hr12(hour)}:${minutes}:${seconds}${ampm(hour)}`;
}

function formatClockDate(date) {
  return `${clockWeekdays[date.getDay()]}, ${date.getDate()} ${clockMonths[date.getMonth()]} ${date.getFullYear()}`;
}
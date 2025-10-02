function updateClock() {
  const now = new Date();

  // Format time (12-hour with AM/PM)
  let hours = now.getHours();
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');
  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12; // 0 → 12
  hours = String(hours).padStart(2, '0');

  document.getElementById("time").textContent =
    `${hours}:${minutes}:${seconds} ${ampm}`;

  // Format date with timezone
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZoneName: 'short' };
  document.getElementById("date").textContent = now.toLocaleDateString("en-US", options);

  // Switch theme (6AM–6PM = day, otherwise night)
  let hour24 = now.getHours();
  if (hour24 >= 6 && hour24 < 18) {
    document.body.classList.add("day");
    document.body.classList.remove("night");
  } else {
    document.body.classList.add("night");
    document.body.classList.remove("day");
  }
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock();

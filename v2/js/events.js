const orderedEvents = eventSchedule(events);
const schedule = [
  ...orderedEvents.filter(item => item.upcoming),
  ...orderedEvents.filter(item => !item.upcoming).reverse()
];

renderArchive(schedule, item => {
  const year = item.start.slice(0, 4);
  const category = item.upcoming ? "Upcoming" : "Past";
  const date = document.createElement("span");
  date.className = "event-date";
  date.textContent = item.date;

  const details = document.createElement("span");
  // Some historical meeting pages have been retired.
  const title = document.createElement(item.url ? "a" : "strong");
  if (item.url) title.href = item.url;
  title.textContent = item.title;
  details.append(title);
  if (item.location) {
    const location = document.createElement("span");
    location.className = "location";
    location.textContent = item.location;
    details.append(" ", location);
  }
  return {year, category, heading: category + " events · " + year, date, details};
});

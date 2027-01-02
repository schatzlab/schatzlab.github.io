function node(tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
}

function link(label, url) {
  const a = node("a", label);
  a.href = url;
  return a;
}

function profile(person, isCurrent) {
  const card = node("li");
  const info = node("div");
  const profileUrl = person.website || person.url || person.linkedin || person.scholar || person.github;
  const name = node("h4");
  name.append(profileUrl ? link(person.name, profileUrl) : person.name);
  info.append(name);
  if (person.photo) {
    const img = node("img");
    img.alt = "";
    img.loading = "lazy";
    img.src = "../images/people/" + person.photo;
    const portrait = profileUrl ? link("", profileUrl) : node("span");
    portrait.className = "portrait";
    if (profileUrl) portrait.setAttribute("aria-label", "Profile of " + person.name);
    portrait.append(img);
    card.append(portrait);
  } else {
    const initials = node("span", person.name.split(",")[0].split(" ").map(s => s[0]).join(""));
    initials.className = "initials";
    initials.setAttribute("aria-hidden", "true");
    card.append(initials);
  }
  const role = node("p");
  if (person.joint) {
    const [title, group] = person.role.split(", joint with ");
    role.append(title + ", joint with ", link(group, person.joint));
  } else role.textContent = person.role;
  info.append(role);
  if (person.bio) info.append(node("p", person.bio));
  const office = node("p", person.office);
  if (isCurrent) {
    const homepage = person.url?.startsWith("https://www.linkedin.com/in/")
      ? person.url
      : person.website;
    const homepageLabel = homepage && /^(?:https?:\/\/)(?:[\w-]+\.)?linkedin\.com\//i.test(homepage)
      ? "LinkedIn"
      : "Website";
    for (const [label, url] of [
      [homepageLabel, homepage],
      ["LinkedIn", person.linkedin === homepage ? null : person.linkedin],
      ["GitHub", person.github],
      ["Scholar", person.scholar],
    ]) {
      if (!url) continue;
      if (office.hasChildNodes()) office.append(" | ");
      const profileLink = link(label, url);
      profileLink.setAttribute("aria-label", person.name + " — " + label);
      office.append(profileLink);
    }
  }
  if (office.hasChildNodes()) {
    office.className = "office";
    info.append(office);
  }
  if (person.next) {
    const next = node("p");
    next.append("→ ", person.nextUrl ? link(person.next, person.nextUrl) : person.next);
    info.append(next);
  }
  card.append(info);
  return card;
}

const sections = [];
for (const [id, roster] of Object.entries(people)) {
  const section = document.getElementById(id);
  const list = node("ul");
  list.append(...roster.map(person => profile(person, id !== "alumni")));
  section.append(list);
  sections.push({section, list, jump: document.querySelector('.jump a[href="#' + id + '"]')});
}

const search = document.querySelector(".directory input");
function filterPeople() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const {section, list, jump} of sections) {
    const before = count;
    for (const card of list.children) {
      const text = (section.querySelector("h3").textContent + " " + card.textContent).toLowerCase();
      card.hidden = !words.every(word => text.includes(word));
      if (!card.hidden) count++;
    }
    section.hidden = jump.hidden = count === before;
  }
  document.querySelector(".directory [role=status]").textContent = !count
    ? "No matches. Try another name or role."
    : search.value.trim() ? count + (count === 1 ? " match" : " matches") : "";
}
search.addEventListener("input", filterPeople);
window.addEventListener("pageshow", filterPeople);
filterPeople();

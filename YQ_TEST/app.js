"use strict";

const STORAGE_KEY = "youthquake-demo-v1";
const people = [
  { id: "YQ-001", name: "Alex Carter", age: 17, church: "Church A", gender: "Female", shirt: "M", workshops: "Worship & Creative Arts", devotion: "Grace", team: "Team Radiant", remarks: "No special requirements", emergency: "Jordan Carter · 555-0101", checkedIn: true, signature: true, phoneReceived: true, shirtGiven: true, packGiven: true, phoneDescription: "Sample phone 1", phoneLocation: "Locker A-01" },
  { id: "YQ-002", name: "Jamie Brooks", age: 16, church: "Church B", gender: "Male", shirt: "L", workshops: "Leadership in Action", devotion: "Hope", team: "Team Brave", remarks: "Peanut allergy", emergency: "Taylor Brooks · 555-0102", checkedIn: true, signature: true, phoneReceived: true, shirtGiven: true, packGiven: true, phoneDescription: "Sample phone 2", phoneLocation: "Locker A-02" },
  { id: "YQ-003", name: "Morgan Reed", age: 18, church: "Church C", gender: "Female", shirt: "S", workshops: "Faith & Everyday Life", devotion: "Joy", team: "Team Radiant", remarks: "Vegetarian meals", emergency: "Casey Reed · 555-0103" },
  { id: "YQ-004", name: "Riley Bennett", age: 15, church: "Church D", gender: "Male", shirt: "M", workshops: "Worship & Creative Arts", devotion: "Faith", team: "Team Wonder", remarks: "No special requirements", emergency: "Avery Bennett · 555-0104" },
  { id: "YQ-005", name: "Harper Hayes", age: 17, church: "Church B", gender: "Female", shirt: "M", workshops: "Leadership in Action", devotion: "Grace", team: "Team Brave", remarks: "No special requirements", emergency: "Quinn Hayes · 555-0105" },
  { id: "YQ-006", name: "Logan Parker", age: 16, church: "Church E", gender: "Male", shirt: "L", workshops: "Faith & Everyday Life", devotion: "Hope", team: "Team Wonder", remarks: "No special requirements", emergency: "Drew Parker · 555-0106" },
  { id: "YQ-007", name: "Avery Collins", age: 18, church: "Church A", gender: "Female", shirt: "S", workshops: "Leadership in Action", devotion: "Joy", team: "Team Brave", remarks: "Seafood allergy", emergency: "Robin Collins · 555-0107" },
  { id: "YQ-008", name: "Elliot Foster", age: 17, church: "Church C", gender: "Male", shirt: "XL", workshops: "Worship & Creative Arts", devotion: "Faith", team: "Team Radiant", remarks: "No special requirements", emergency: "Cameron Foster · 555-0108" }
];

const extraNames = [
  ["Casey Morgan", "Female"], ["Noah Mitchell", "Male"], ["Olivia Turner", "Female"], ["Caleb Ward", "Male"],
  ["Sophia Cooper", "Female"], ["Nathan Gray", "Male"], ["Ella Simmons", "Female"], ["Lucas Powell", "Male"],
  ["Rachel Hughes", "Female"], ["Benjamin Kelly", "Male"], ["Jack Russell", "Male"], ["Samuel Bryant", "Male"],
  ["Jasmine Bell", "Female"], ["Aaron Griffin", "Male"], ["Natalie Perry", "Female"], ["Matthew Butler", "Male"],
  ["Claire Barnes", "Female"], ["Jonathan Ross", "Male"], ["Megan Henderson", "Female"], ["Elijah Coleman", "Male"],
  ["Sarah Jenkins", "Female"], ["Isaac Patterson", "Male"], ["Grace Alexander", "Female"], ["Adam Simmons", "Male"],
  ["Hannah Wallace", "Female"], ["Joel Fisher", "Male"], ["Rebecca Ellis", "Female"], ["Joseph Stone", "Male"],
  ["Faith Murray", "Female"], ["Thomas West", "Male"], ["Abigail Porter", "Female"], ["Evan Spencer", "Male"],
  ["Emily Warren", "Female"], ["David Franklin", "Male"], ["Ruth Lawson", "Female"], ["Andrew Mason", "Male"],
  ["Joanna Fletcher", "Female"], ["Nicholas Webb", "Male"], ["Lucy Chapman", "Female"], ["Gabriel Armstrong", "Male"],
  ["Bethany Wells", "Female"], ["Ryan Kennedy", "Male"]
];
const churches = ["Church A", "Church B", "Church C", "Church D", "Church E"];
const workshopOptions = [
  ["Worship & Creative Arts", "Leadership in Action", "Faith & Everyday Life"],
  ["Prayer & Reflection", "Serving Our Community", "Music & Worship"],
  ["Living Your Faith", "Building Friendships", "Creative Storytelling"]
];
const devotionGroups = ["D1", "D2", "D3", "D4"];
const teamGroups = ["T1", "T2", "T3"];
const sizes = ["S", "M", "L", "XL"];

extraNames.forEach(([name, gender], index) => {
  const number = index + 9;
  people.push({
    id: `YQ-${String(number).padStart(3, "0")}`, name, age: 15 + index % 4, gender,
    church: churches[index % churches.length], shirt: sizes[index % sizes.length],
    workshops: workshopOptions[0][index % workshopOptions[0].length], devotion: devotionGroups[index % devotionGroups.length],
    team: teamGroups[index % teamGroups.length], remarks: "No special requirements",
    emergency: `Sample contact · 555-01${String(number).padStart(2, "0")}`
  });
});

const defaultPeople = () => people.map((person, index) => ({
  signature: false, phoneReceived: false, shirtGiven: false, packGiven: false,
  phoneDescription: "", phoneLocation: "", phoneCollectedAt: "", phoneReturnedAt: "",
  noPhone: false, shirtPending: false, followUp: false, followUpNote: "", checkedIn: false, ...person,
  workshopCheckIns: ["", "", ""],
  workshops: [
    person.workshops,
    workshopOptions[1][Math.floor(index / 3) % 3],
    workshopOptions[2][Math.floor(index / 9) % 3]
  ]
}));

const departments = ["Logistics", "Admin", "Team-building", "Food", "Worship"];
const defaultStaff = () => [
  { id: "M-001", name: "Jordan Ellis", category: "Mentor", devotion: "Grace", departments: ["Admin", "Logistics"] },
  { id: "M-002", name: "Taylor Morgan", category: "Mentor", devotion: "D1", departments: ["Food"] },
  { id: "M-003", name: "Casey Walker", category: "Mentor", devotion: "", departments: [] },
  { id: "M-004", name: "Avery Parker", category: "Mentor", devotion: "Hope", departments: ["Worship", "Team-building"] },
  { id: "S-001", name: "Riley Hughes", category: "Speaker" },
  { id: "S-002", name: "Cameron Bennett", category: "Speaker" },
  { id: "O-001", name: "Morgan Fletcher", category: "Observer" },
  { id: "O-002", name: "Jamie Wallace", category: "Observer" }
].map(person => ({
  church: "Church A", shirt: "M", remarks: "No special requirements", emergency: "Sample contact",
  signature: false, phoneReceived: false, shirtGiven: false, packGiven: false,
  phoneDescription: "", phoneLocation: "", phoneCollectedAt: "", phoneReturnedAt: "",
  noPhone: false, shirtPending: false, followUp: false, followUpNote: "", checkedIn: false,
  ...person
}));

let participants = defaultPeople();
let staff = defaultStaff();
let activity = [];
let selectedId = null;
let toastTimer;
let editingField = null;
const $ = id => document.getElementById(id);
const allPeople = () => [...participants, ...staff];
const findPerson = id => allPeople().find(person => person.id === id);
const categoryOf = person => person.category || "Participant";
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const initials = name => name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase();
const needsAttention = person => person.shirtPending || person.followUp;
const status = person => `<span class="status ${person.checkedIn ? "checked" : "pending"}">${person.checkedIn ? "Checked in" : "Yet to arrive"}</span>${needsAttention(person) ? ' <span class="status attention">Needs attention</span>' : ""}`;
const personCell = person => `<div class="person-cell"><span class="avatar">${escapeHtml(initials(person.name))}</span><span><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.id)} · ${escapeHtml(categoryOf(person))}</small></span></div>`;
const ready = person => person.packGiven &&
  (categoryOf(person) !== "Participant" || person.noPhone ||
    (person.phoneReceived && person.phoneDescription.trim() && person.phoneLocation.trim())) &&
  (person.shirtGiven || person.shirtPending);
const formatTime = value => value ? new Date(value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "Not recorded";

function notify(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3500);
}

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const stored = JSON.parse(saved);
      const parsed = Array.isArray(stored) ? stored : stored.participants;
      if (!Array.isArray(stored)) {
        if (!Array.isArray(stored.activity) || stored.activity.some(entry =>
          !entry || !["check-in", "checklist", "phone", "workshop", "workspace"].includes(entry.type) ||
          typeof entry.timestamp !== "string" || Number.isNaN(Date.parse(entry.timestamp)) ||
          typeof entry.personId !== "string" || typeof entry.description !== "string"
        )) throw new Error("Invalid activity data");
        activity = stored.activity;
      }
      if (!Array.isArray(parsed) || ![8, people.length].includes(parsed.length) || parsed.some((person, index) =>
        !person || person.id !== people[index].id ||
        !["signature", "phoneReceived", "shirtGiven", "packGiven", "checkedIn"].every(key => typeof person[key] === "boolean") ||
        !["phoneDescription", "phoneLocation"].every(key => typeof person[key] === "string") ||
        !["noPhone", "shirtPending", "followUp"].every(key => person[key] === undefined || typeof person[key] === "boolean") ||
        !["followUpNote", "phoneCollectedAt", "phoneReturnedAt"].every(key => person[key] === undefined || typeof person[key] === "string") ||
        !(person.workshopCheckIns === undefined || Array.isArray(person.workshopCheckIns) && person.workshopCheckIns.length === 3 &&
          person.workshopCheckIns.every(value => typeof value === "string")) ||
        !(typeof person.workshops === "string" && person.workshops.trim() ||
          Array.isArray(person.workshops) && person.workshops.length === 3 &&
          person.workshops.every(choice => typeof choice === "string" && choice.trim()))
      )) throw new Error("Invalid demo data");
      const defaults = defaultPeople();
      const staffDefaults = defaultStaff();
      const savedStaff = Array.isArray(stored) ? undefined : stored.staff;
      if (savedStaff !== undefined && (!Array.isArray(savedStaff) || savedStaff.length !== staffDefaults.length || savedStaff.some((person, index) =>
        !person || person.id !== staffDefaults[index].id || person.category !== staffDefaults[index].category ||
        !["signature", "phoneReceived", "shirtGiven", "packGiven", "checkedIn", "noPhone", "shirtPending", "followUp"].every(key => typeof person[key] === "boolean") ||
        !["phoneDescription", "phoneLocation", "phoneCollectedAt", "phoneReturnedAt", "followUpNote"].every(key => typeof person[key] === "string") ||
        person.category === "Mentor" && (typeof person.devotion !== "string" || !Array.isArray(person.departments) || person.departments.some(department => !departments.includes(department)))
      ))) throw new Error("Invalid mentor or guest data");
      const needsMigration = Array.isArray(stored) || savedStaff === undefined || parsed.length !== people.length || parsed.some(person => typeof person.workshops === "string" || person.noPhone === undefined || person.workshopCheckIns === undefined);
      participants = [
        ...parsed.map((person, index) => ({
          noPhone: false, shirtPending: false, followUp: false, followUpNote: "", phoneCollectedAt: "", phoneReturnedAt: "",
          workshopCheckIns: ["", "", ""],
          ...person,
          name: defaults[index].name, church: defaults[index].church, emergency: defaults[index].emergency,
          workshops: typeof person.workshops === "string"
            ? [person.workshops, ...defaults[index].workshops.slice(1)] : person.workshops
        })),
        ...defaults.slice(parsed.length)
      ];
      staff = savedStaff ? savedStaff.map((person, index) => ({ ...person, name: staffDefaults[index].name, church: staffDefaults[index].church, emergency: staffDefaults[index].emergency })) : staffDefaults;
      if (needsMigration) save();
    }
  } catch (error) {
    console.error("Could not load saved demo data:", error);
    notify("Saved demo data could not be loaded. Using sample data.");
  }
}

function save(entries = []) {
  try {
    const updatedActivity = [...entries, ...activity].slice(0, 500);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ participants, staff, activity: updatedActivity }));
    activity = updatedActivity;
    return true;
  } catch (error) {
    console.error("Could not save demo data:", error);
    notify("Changes could not be saved in this browser.");
    return false;
  }
}

function activityEntry(type, person, description) {
  return { timestamp: new Date().toISOString(), type, personId: person ? person.id : "", description };
}

function renderActivity() {
  const search = $("activity-search").value.trim().toLowerCase();
  const filter = $("activity-filter").value;
  const rows = activity.filter(entry => {
    const person = findPerson(entry.personId);
    return (filter === "all" || entry.type === filter) &&
      `${person ? person.name : ""} ${entry.personId} ${entry.description}`.toLowerCase().includes(search);
  });
  $("activity-count").textContent = `${rows.length} shown`;
  $("activity-table").innerHTML = rows.length ? rows.map(entry => {
    const person = findPerson(entry.personId);
    return `<tr><td>${escapeHtml(formatTime(entry.timestamp))}</td><td>${person ? personCell(person) : entry.personId ? escapeHtml(entry.personId) : "Workspace"}</td><td>${escapeHtml(entry.description)}</td><td>${person ? `<button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button>` : ""}</td></tr>`;
  }).join("") : '<tr><td colspan="4" class="empty-state">No activity to show. Actions made before this log was added are not available.</td></tr>';
}

function renderDashboard() {
  const total = participants.length;
  const checked = participants.filter(person => person.checkedIn).length;
  const phones = allPeople().filter(person => person.phoneReceived && !person.phoneReturnedAt).length;
  const percentage = total ? Math.round(checked / total * 100) : 0;
  $("stat-total").textContent = total;
  $("stat-checked").textContent = checked;
  $("stat-pending").textContent = total - checked;
  $("stat-phones").textContent = phones;
  $("progress-percent").textContent = `${percentage}%`;
  $("progress-count").textContent = `${checked} of ${total} participants`;
  $("progress-bar").style.width = `${percentage}%`;
  $("overview-table").innerHTML = participants.slice(0, 5).map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.church)}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("");
}

function matches(person, search) {
  return `${person.name} ${person.church} ${person.id}`.toLowerCase().includes(search.trim().toLowerCase());
}

function renderDeskList() {
  const category = $("desk-category").value;
  const filtered = allPeople().filter(person => matches(person, $("desk-search").value) && (category === "all" || categoryOf(person) === category));
  $("desk-count").textContent = `${filtered.length} people`;
  $("desk-results").innerHTML = filtered.length ? filtered.map(person => `<button type="button" class="desk-person ${person.id === selectedId ? "selected" : ""}" data-id="${escapeHtml(person.id)}" aria-pressed="${person.id === selectedId}">${personCell(person)}<i class="bi bi-chevron-right"></i></button>`).join("") : '<div class="empty-state">No records found. Try another search.</div>';
}

function matchesStatus(person, filter) {
  return filter === "all" || (filter === "checked" ? person.checkedIn : filter === "attention" ? needsAttention(person) : !person.checkedIn);
}

function renderDirectory() {
  const filter = $("status-filter").value;
  const filtered = participants.filter(person => matches(person, $("participant-search").value) && matchesStatus(person, filter));
  $("participant-count").textContent = filtered.length;
  $("participants-table").innerHTML = filtered.length ? filtered.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.church)}</td><td>${escapeHtml(person.shirt)}</td><td>${escapeHtml(person.devotion)}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("") : '<tr><td colspan="6" class="empty-state">No participants match your search.</td></tr>';
}

function renderStaff() {
  const category = $("staff-category").value;
  const filtered = staff.filter(person => matches(person, $("staff-search").value) &&
    (category === "all" || person.category === category) && matchesStatus(person, $("staff-status").value));
  $("staff-count").textContent = filtered.length;
  $("staff-table").innerHTML = filtered.length ? filtered.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.category)}</td><td>${person.category === "Mentor" ? escapeHtml(person.devotion || "Unassigned") : "—"}</td><td>${person.category === "Mentor" ? escapeHtml(person.departments.join(", ") || "Unassigned") : "—"}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("") : '<tr><td colspan="6" class="empty-state">No records match your search.</td></tr>';
}

function renderGroups() {
  [
    { key: "devotion", list: "devotion-group-list", summary: "devotion-summary" },
    { key: "team", list: "team-group-list", summary: "team-summary" }
  ].forEach(({ key, list, summary }) => {
    const container = $(list);
    const openGroups = new Set(Array.from(container.querySelectorAll("details[open]"), detail => detail.dataset.group));
    const groups = new Map();
    participants.forEach(person => {
      if (!groups.has(person[key])) groups.set(person[key], []);
      groups.get(person[key]).push(person);
    });
    $(summary).textContent = `${groups.size} groups · ${participants.length} participants`;
    container.innerHTML = Array.from(groups, ([name, members]) => {
      const checked = members.filter(person => person.checkedIn).length;
      const mentors = key === "devotion" ? staff.filter(person => person.category === "Mentor" && person.devotion === name) : [];
      return `<details class="panel group-card" data-group="${escapeHtml(name)}" ${openGroups.has(name) ? "open" : ""}>
        <summary><span class="group-icon ${key === "devotion" ? "purple" : "blue"}"><i class="bi ${key === "devotion" ? "bi-book" : "bi-people"}"></i></span>
          <span class="group-name"><strong>${escapeHtml(name)}</strong><small>${members.length} participants · ${checked} checked in${key === "devotion" ? ` · ${mentors.length} mentors` : ""}</small></span><i class="bi bi-chevron-down group-chevron"></i></summary>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>${key === "devotion" ? "PERSON" : "PARTICIPANT"}</th><th>CHURCH</th><th>STATUS</th><th></th></tr></thead><tbody>
          ${members.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.church)}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("")}
          ${mentors.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.church)}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("")}
        </tbody></table></div></details>`;
    }).join("");
  });
}

function renderWorkshops() {
  const day = Number($("workshop-day").value);
  const container = $("workshop-list");
  const open = new Set(Array.from(container.querySelectorAll("details[open]"), detail => detail.dataset.group));
  const names = workshopNames(day);
  container.innerHTML = names.map(name => {
    const members = participants.filter(person => person.workshops[day] === name);
    const checked = members.filter(person => person.checkedIn).length;
    const attended = members.filter(person => person.workshopCheckIns[day]).length;
    return `<details class="panel group-card" data-group="${escapeHtml(name)}" ${open.has(name) ? "open" : ""}>
      <summary><span class="group-icon purple"><i class="bi bi-calendar3"></i></span><span class="group-name"><strong>${escapeHtml(name)}</strong><small>${members.length} participants · ${checked} checked in to camp · ${attended} checked in to workshop</small></span><i class="bi bi-chevron-down group-chevron"></i></summary>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>PARTICIPANT</th><th>CHURCH</th><th>STATUS</th><th></th></tr></thead><tbody>${members.length ? members.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.church)}</td><td>${status(person)}</td><td><button class="row-action open-person" data-id="${escapeHtml(person.id)}" aria-label="Open ${escapeHtml(person.name)} at check-in"><i class="bi bi-arrow-up-right"></i></button></td></tr>`).join("") : '<tr><td colspan="4" class="empty-state">No participants in this workshop.</td></tr>'}</tbody></table></div></details>`;
  }).join("");
  renderWorkshopCheckIn();
}

function workshopNames(day) {
  return [...new Set([...workshopOptions[day], ...participants.map(person => person.workshops[day])])];
}

function renderWorkshopCheckIn() {
  const day = Number($("workshop-day").value);
  const select = $("ws-checkin-workshop");
  const names = workshopNames(day);
  const workshop = names.includes(select.value) ? select.value : names[0];
  select.innerHTML = names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
  select.value = workshop;
  const members = participants.filter(person => person.workshops[day] === workshop);
  const checked = members.filter(person => person.workshopCheckIns[day])
    .sort((a, b) => b.workshopCheckIns[day].localeCompare(a.workshopCheckIns[day]));
  const pending = members.filter(person => !person.workshopCheckIns[day]);
  const percentage = members.length ? Math.round(checked.length / members.length * 100) : 0;
  $("ws-progress-count").textContent = `${checked.length} of ${members.length}`;
  $("ws-progress-bar").style.width = `${percentage}%`;
  $("ws-checked-count").textContent = checked.length;
  $("ws-pending-count").textContent = pending.length;
  $("ws-checked-list").innerHTML = checked.length ? checked.map(person => `<li>${personCell(person)}<small class="ws-time">${escapeHtml(formatTime(person.workshopCheckIns[day]))}</small><button type="button" class="row-action ws-undo" data-id="${escapeHtml(person.id)}" aria-label="Undo workshop check-in for ${escapeHtml(person.name)}" title="Undo check-in"><i class="bi bi-arrow-counterclockwise"></i></button></li>`).join("") : '<li class="empty-state">No one has checked in yet.</li>';
  $("ws-pending-list").innerHTML = pending.length ? pending.map(person => `<li>${personCell(person)}<button type="button" class="row-action ws-verify" data-id="${escapeHtml(person.id)}" aria-label="Check in ${escapeHtml(person.name)} without scanning" title="Check in without scanning"><i class="bi bi-box-arrow-in-right"></i></button></li>`).join("") : `<li class="empty-state">${members.length ? "Everyone has checked in." : "No participants in this workshop."}</li>`;
}

let wsScanner = null;
let wsScanning = false;
let wsLastScan = { code: "", at: 0 };
let wsResultTimer;

function showWorkshopResult(valid, title, detail, person) {
  const overlay = $("ws-result");
  overlay.classList.toggle("valid", valid);
  overlay.classList.toggle("invalid", !valid);
  $("ws-result-icon").className = `bi ${valid ? "bi-check-lg" : "bi-x-lg"}`;
  $("ws-result-kicker").textContent = valid ? "VALID CHECK-IN" : "INVALID CHECK-IN";
  $("ws-result-title").textContent = title;
  $("ws-result-detail").textContent = detail;
  $("ws-result-person").innerHTML = person ? personCell(person) : "";
  overlay.hidden = false;
  $("ws-result-next").focus();
  clearTimeout(wsResultTimer);
  if (valid) wsResultTimer = setTimeout(closeWorkshopResult, 3000);
}

function closeWorkshopResult() {
  clearTimeout(wsResultTimer);
  if ($("ws-result").hidden) return;
  $("ws-result").hidden = true;
  if (!wsScanning) $("ws-manual-code").focus();
}

function verifyWorkshopCode(raw) {
  const day = Number($("workshop-day").value);
  const workshop = $("ws-checkin-workshop").value;
  const code = String(raw).trim().toUpperCase();
  const shown = code.length > 40 ? `${code.slice(0, 40)}…` : code;
  const person = participants.find(item => item.id === code);
  if (!person) {
    const other = findPerson(code);
    showWorkshopResult(false, other ? "Not a participant" : "Code not recognised",
      other ? `${other.name} is a ${other.category.toLowerCase()}. Workshop check-in is for participants only.` : `"${shown || "(empty)"}" does not match any registered participant.`, other);
    return;
  }
  if (person.workshops[day] !== workshop) {
    showWorkshopResult(false, "Wrong workshop", `${person.name} is registered for "${person.workshops[day]}" on Day ${day + 1}, not "${workshop}".`, person);
    return;
  }
  if (person.workshopCheckIns[day]) {
    showWorkshopResult(false, "Already checked in", `${person.name} already checked in to "${workshop}" at ${formatTime(person.workshopCheckIns[day])}.`, person);
    return;
  }
  person.workshopCheckIns[day] = new Date().toISOString();
  save([activityEntry("workshop", person, `Workshop check-in: ${workshop} (Day ${day + 1})`)]);
  renderWorkshops();
  renderActivity();
  showWorkshopResult(true, person.name, `Checked in to "${workshop}" · Day ${day + 1}`, person);
}

function setScanStatus(message) {
  $("ws-scan-status").textContent = message;
}

function updateScanToggle() {
  $("ws-scan-toggle").innerHTML = wsScanning ? '<i class="bi bi-camera-video-off"></i> Stop scanning' : '<i class="bi bi-camera"></i> Start scanning';
  $("ws-scan-toggle").className = wsScanning ? "btn-secondary-custom" : "btn-primary-custom";
  $("ws-reader-placeholder").hidden = wsScanning;
}

function onWorkshopScan(text) {
  const now = Date.now();
  // A code stays in frame for many callbacks; only accept it again after it has been out of view briefly.
  const repeat = text === wsLastScan.code && now - wsLastScan.at < 2500;
  wsLastScan = { code: text, at: now };
  if (repeat || !$("ws-result").hidden) return;
  verifyWorkshopCode(text);
}

async function startScanner() {
  if (typeof Html5Qrcode === "undefined") {
    setScanStatus("The scanner could not load. Check your internet connection, or enter IDs manually.");
    return;
  }
  $("ws-scan-toggle").disabled = true;
  setScanStatus("Starting camera…");
  try {
    wsScanner = wsScanner || new Html5Qrcode("ws-reader");
    await wsScanner.start({ facingMode: "environment" }, {
      fps: 10,
      qrbox: (width, height) => {
        const size = Math.max(120, Math.floor(Math.min(width, height) * 0.7));
        return { width: size, height: size };
      }
    }, onWorkshopScan, () => {});
    if (location.hash !== "#workshops" || $("app-shell").hidden) {
      // Staff left the page while the camera permission prompt was open.
      await wsScanner.stop();
      setScanStatus("");
      return;
    }
    wsScanning = true;
    setScanStatus("Point the camera at a participant's QR code.");
  } catch (error) {
    console.error("Could not start camera:", error);
    setScanStatus("Camera unavailable. Allow camera access (the page must be served from localhost or HTTPS), or enter IDs manually.");
  } finally {
    $("ws-scan-toggle").disabled = false;
    updateScanToggle();
  }
}

async function stopScanner() {
  if (!wsScanning) return;
  wsScanning = false;
  updateScanToggle();
  setScanStatus("");
  try {
    await wsScanner.stop();
  } catch (error) {
    console.error("Could not stop camera:", error);
  }
}

function renderPhones() {
  const search = $("phone-search").value.trim().toLowerCase();
  const filter = $("phone-filter").value;
  const filtered = allPeople().filter(person => person.phoneReceived &&
    `${person.name} ${person.id} ${person.church} ${person.phoneLocation}`.toLowerCase().includes(search) &&
    (filter === "all" || (filter === "returned" ? !!person.phoneReturnedAt : !person.phoneReturnedAt)));
  $("phone-count").textContent = `${filtered.length} shown`;
  $("phone-table").innerHTML = filtered.length ? filtered.map(person => `<tr><td>${personCell(person)}</td><td>${escapeHtml(person.phoneDescription || "Not recorded")}</td><td>${escapeHtml(person.phoneLocation || "Not recorded")}</td><td>${escapeHtml(formatTime(person.phoneCollectedAt))}</td><td>${person.phoneReturnedAt ? `<span class="status checked">Returned</span><small class="phone-time">${escapeHtml(formatTime(person.phoneReturnedAt))}</small>` : '<span class="status pending">In custody</span>'}</td><td><button type="button" class="btn-secondary-custom phone-action" data-id="${escapeHtml(person.id)}">${person.phoneReturnedAt ? "Undo return" : "Mark returned"}</button></td></tr>`).join("") : '<tr><td colspan="6" class="empty-state">No collected phones match your search.</td></tr>';
}

function infoItem(label, value) {
  return `<div class="info-item"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function renderDetail() {
  const person = findPerson(selectedId);
  if (!person) {
    $("detail-panel").innerHTML = '<div class="empty-detail"><div><i class="bi bi-person-vcard"></i><h2>Select a person</h2><p>Choose a record from the list to view its details.</p></div></div>';
    return;
  }
  const checkbox = (key, label, disabled = false) => `<label class="check-row"><input type="checkbox" data-field="${key}" ${person[key] ? "checked" : ""} ${disabled ? "disabled" : ""}> <span>${label}</span></label>`;
  const mentor = person.category === "Mentor";
  const groupOptions = [...new Set(participants.map(item => item.devotion))].sort();
  $("detail-panel").innerHTML = `
    <div class="detail-heading"><span class="avatar">${escapeHtml(initials(person.name))}</span><div><h2>${escapeHtml(person.name)}</h2><p>${escapeHtml(person.id)} · ${escapeHtml(categoryOf(person))} · ${escapeHtml(person.church)}</p></div>${status(person)}</div>
    <div class="detail-section"><h3>Details</h3><div class="info-grid">
      ${person.category ? "" : `${infoItem("Age", person.age)}${infoItem("Gender", person.gender)}`}${infoItem("Shirt size", person.shirt)}
      ${person.category ? "" : `${infoItem("Devotion group", person.devotion)}${infoItem("Team building group", person.team)}`}
      ${infoItem("Emergency contact", person.emergency)}
    </div><div class="remarks"><strong>Remarks & requirements</strong>${escapeHtml(person.remarks)}</div></div>
    ${mentor ? `<div class="detail-section"><h3>Mentor assignments</h3><div class="assignment-fields">
      <label class="field-label" for="mentor-devotion">DEVOTION GROUP</label><select class="filter-select" id="mentor-devotion" data-assignment="devotion"><option value="">Unassigned</option>${groupOptions.map(group => `<option value="${escapeHtml(group)}" ${person.devotion === group ? "selected" : ""}>${escapeHtml(group)}</option>`).join("")}</select>
      <fieldset><legend class="field-label">DEPARTMENTS</legend><div class="department-options">${departments.map(department => `<label><input type="checkbox" data-assignment="department" value="${escapeHtml(department)}" ${person.departments.includes(department) ? "checked" : ""}>${escapeHtml(department)}</label>`).join("")}</div></fieldset>
    </div></div>` : ""}
    ${person.category ? "" : `<div class="detail-section"><h3>Workshop choices</h3><div class="info-grid">
      ${person.workshops.map((choice, index) => infoItem(`Day ${index + 1}`, choice)).join("")}
    </div></div>`}
    <div class="detail-section"><h3>Arrival checklist</h3><div class="checklist">
      ${!person.category || person.phoneReceived ? checkbox("phoneReceived", `Phone received for safekeeping${person.category ? " (previously recorded)" : ""}`, !!person.phoneReturnedAt) : ""}
      ${person.category ? "" : checkbox("noPhone", "No phone to collect", !!person.phoneReturnedAt)}
      ${checkbox("shirtGiven", "Camp shirt given")}
      ${checkbox("shirtPending", "Shirt unavailable — follow up")}
      ${checkbox("packGiven", "Camp information pack given")}
      ${checkbox("followUp", "Other staff follow-up needed")}
    </div>${!person.category || person.phoneReceived ? `<div class="phone-fields">
      <label class="field-label">PHONE DESCRIPTION<input type="text" data-field="phoneDescription" value="${escapeHtml(person.phoneDescription)}" placeholder="e.g. Black smartphone" ${person.phoneReceived && !person.phoneReturnedAt ? "" : "disabled"}></label>
      <label class="field-label">STORAGE LOCATION<input type="text" data-field="phoneLocation" value="${escapeHtml(person.phoneLocation)}" placeholder="e.g. Box A · 03" ${person.phoneReceived && !person.phoneReturnedAt ? "" : "disabled"}></label>
    </div>${person.phoneReturnedAt ? '<p class="checkin-note">Phone returned. Undo the return in Phone returns before changing its custody details.</p>' : ""}` : ""}
    <div class="phone-fields"><label class="field-label">FOLLOW-UP DETAILS<input type="text" data-field="followUpNote" value="${escapeHtml(person.followUpNote)}" placeholder="What does staff need to follow up?" ${person.followUp ? "" : "disabled"}></label></div>
    <p class="checkin-note">The information pack is required. ${person.category ? "Phone collection is not part of this check-in." : "Record a phone or select no phone."} Give the shirt or flag it for follow-up.</p>
    <div class="detail-actions"><button type="button" class="${person.checkedIn ? "btn-secondary-custom" : "btn-primary-custom"}" id="complete-checkin" ${!person.checkedIn && !ready(person) ? "disabled" : ""}>${person.checkedIn ? '<i class="bi bi-arrow-counterclockwise"></i> Undo check-in' : '<i class="bi bi-check2"></i> Complete check-in'}</button><small id="checkin-hint">${person.checkedIn ? "This person is checked in." : ready(person) ? "Everything is ready." : "Complete all items to continue."}</small></div></div>`;
}

function renderAll() {
  renderDashboard();
  renderDeskList();
  renderDirectory();
  renderStaff();
  renderDetail();
  renderGroups();
  renderWorkshops();
  renderPhones();
  renderActivity();
}

function showPage() {
  const pages = ["dashboard", "check-in", "participants", "staff", "devotion-groups", "team-groups", "workshops", "phone-returns", "finance", "activity", "reports"];
  const current = pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : "dashboard";
  document.querySelectorAll(".page").forEach(page => { page.hidden = page.id !== current; });
  document.querySelectorAll("[data-page]").forEach(link => {
    const active = link.dataset.page === current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  $("breadcrumb").textContent = { dashboard: "Overview", "check-in": "Check-in desk", participants: "Participants", staff: "Mentors & guests", "devotion-groups": "Devotion groups", "team-groups": "Team-building groups", workshops: "Workshops", "phone-returns": "Phone returns", finance: "Finance", activity: "Activity log", reports: "Reports" }[current];
}

function openPerson(id) {
  selectedId = id;
  $("desk-search").value = "";
  $("desk-category").value = "all";
  renderDeskList();
  renderDetail();
  location.hash = "check-in";
  showPage();
}

function csvCell(value) {
  let text = String(value == null ? "" : value);
  if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function downloadCsv(filename, headers, rows) {
  const csv = "\ufeff" + [headers, ...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify("Your CSV download has started.");
}

document.addEventListener("click", event => {
  const openButton = event.target.closest(".open-person");
  if (openButton) openPerson(openButton.dataset.id);
  const deskButton = event.target.closest(".desk-person");
  if (deskButton) {
    selectedId = deskButton.dataset.id;
    renderDeskList();
    renderDetail();
  }
  const phoneButton = event.target.closest(".phone-action");
  if (phoneButton) {
    const person = findPerson(phoneButton.dataset.id);
    if (!person || !person.phoneReceived) return;
    if (!person.phoneReturnedAt && (!person.phoneDescription.trim() || !person.phoneLocation.trim())) {
      notify("Record the phone description and storage location at check-in before returning it.");
      return;
    }
    if (!confirm(person.phoneReturnedAt ? `Undo the phone return for ${person.name}?` : `Confirm that the phone for ${person.name} has been returned?`)) return;
    person.phoneReturnedAt = person.phoneReturnedAt ? "" : new Date().toISOString();
    const saved = save([activityEntry("phone", person, person.phoneReturnedAt ? "Phone returned" : "Phone return undone")]);
    renderAll();
    if (saved) notify(person.phoneReturnedAt ? `Phone return recorded for ${person.name}.` : `Phone return undone for ${person.name}.`);
  }
  const wsVerify = event.target.closest(".ws-verify");
  if (wsVerify) verifyWorkshopCode(wsVerify.dataset.id);
  const wsUndo = event.target.closest(".ws-undo");
  if (wsUndo) {
    const person = participants.find(item => item.id === wsUndo.dataset.id);
    const day = Number($("workshop-day").value);
    if (!person || !person.workshopCheckIns[day]) return;
    const workshop = person.workshops[day];
    if (!confirm(`Undo the workshop check-in for ${person.name}?`)) return;
    person.workshopCheckIns[day] = "";
    const saved = save([activityEntry("workshop", person, `Workshop check-in undone: ${workshop} (Day ${day + 1})`)]);
    renderWorkshops();
    renderActivity();
    if (saved) notify(`Workshop check-in undone for ${person.name}.`);
  }
  if (event.target.closest("#complete-checkin")) {
    const person = findPerson(selectedId);
    if (!person || (!person.checkedIn && !ready(person))) return;
    person.checkedIn = !person.checkedIn;
    const saved = save([activityEntry("check-in", person, person.checkedIn ? "Check-in completed" : "Check-in undone")]);
    renderAll();
    if (saved) notify(person.checkedIn ? `${person.name} is checked in.` : `Check-in undone for ${person.name}.`);
  }
});

$("detail-panel").addEventListener("focusin", event => {
  if (event.target.type === "text") editingField = { field: event.target.dataset.field, personId: selectedId, logged: false };
});

$("detail-panel").addEventListener("change", event => {
  const field = event.target.dataset.assignment;
  if (!field) return;
  const person = findPerson(selectedId);
  if (!person || person.category !== "Mentor") return;
  if (field === "devotion") {
    const validGroups = participants.map(item => item.devotion);
    if (event.target.value && !validGroups.includes(event.target.value)) return;
    person.devotion = event.target.value;
  } else if (field === "department" && departments.includes(event.target.value)) {
    person.departments = departments.filter(department =>
      department === event.target.value ? event.target.checked : person.departments.includes(department));
  } else return;
  const saved = save([activityEntry("checklist", person, field === "devotion" ? "Devotion group assignment changed" : "Department assignments changed")]);
  renderStaff();
  renderGroups();
  renderActivity();
  if (saved) notify("Mentor assignments saved.");
});

$("detail-panel").addEventListener("input", event => {
  const field = event.target.dataset.field;
  const person = findPerson(selectedId);
  if (!person || !["phoneReceived", "noPhone", "shirtGiven", "shirtPending", "packGiven", "followUp", "followUpNote", "phoneDescription", "phoneLocation"].includes(field)) return;
  const wasCheckedIn = person.checkedIn;
  const before = { ...person };
  person[field] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
  if (field === "phoneReceived") {
    if (person.phoneReceived) person.noPhone = false;
    person.phoneCollectedAt = person.phoneReceived ? new Date().toISOString() : "";
  }
  if (field === "noPhone" && person.noPhone) {
    person.phoneReceived = false;
    person.phoneCollectedAt = "";
  }
  if (field === "shirtGiven" && person.shirtGiven) person.shirtPending = false;
  if (field === "shirtPending" && person.shirtPending) person.shirtGiven = false;
  if (!ready(person)) person.checkedIn = false;
  const labels = {
    phoneReceived: ["Phone collection removed", "Phone collection recorded"],
    noPhone: ["No-phone status removed", "Participant marked as having no phone"],
    shirtGiven: ["Shirt given confirmation removed", "Shirt given"],
    shirtPending: ["Missing-shirt follow-up cleared", "Shirt marked unavailable"],
    packGiven: ["Pack given confirmation removed", "Information pack given"],
    followUp: ["Staff follow-up cleared", "Staff follow-up requested"]
  };
  const entries = [];
  if (event.target.type === "checkbox") {
    Object.keys(labels).forEach(key => {
      if (before[key] !== person[key]) entries.push(activityEntry(key === "phoneReceived" || key === "noPhone" ? "phone" : "checklist", person, labels[key][person[key] ? 1 : 0]));
    });
  } else if (!editingField || editingField.field !== field || editingField.personId !== person.id || !editingField.logged) {
    const descriptions = { phoneDescription: "Phone description edited", phoneLocation: "Phone storage location edited", followUpNote: "Staff follow-up details edited" };
    entries.push(activityEntry(field === "followUpNote" ? "checklist" : "phone", person, descriptions[field]));
  }
  if (wasCheckedIn && !person.checkedIn) entries.push(activityEntry("check-in", person, "Check-in automatically cleared after checklist change"));
  const saved = save(entries.reverse());
  if (saved && editingField && event.target.type !== "checkbox") editingField.logged = true;
  renderDashboard();
  renderDirectory();
  renderStaff();
  renderGroups();
  renderWorkshops();
  renderPhones();
  renderActivity();
  if (event.target.type === "checkbox") {
    renderDetail();
  } else if (wasCheckedIn && !person.checkedIn) {
    const position = event.target.selectionStart;
    renderDetail();
    const input = $("detail-panel").querySelector(`[data-field="${field}"]`);
    input.focus();
    if (editingField && saved) editingField.logged = true;
    input.setSelectionRange(position, position);
  } else {
    const button = $("complete-checkin");
    if (button && !person.checkedIn) {
      button.disabled = !ready(person);
      $("checkin-hint").textContent = ready(person) ? "Everything is ready." : "Complete all items to continue.";
    }
  }
});

$("desk-search").addEventListener("input", renderDeskList);
$("desk-category").addEventListener("change", renderDeskList);
$("participant-search").addEventListener("input", renderDirectory);
$("status-filter").addEventListener("change", renderDirectory);
$("staff-search").addEventListener("input", renderStaff);
$("staff-category").addEventListener("change", renderStaff);
$("staff-status").addEventListener("change", renderStaff);
$("workshop-day").addEventListener("change", renderWorkshops);
$("ws-checkin-workshop").addEventListener("change", renderWorkshopCheckIn);
$("ws-scan-toggle").addEventListener("click", () => wsScanning ? stopScanner() : startScanner());
$("ws-manual-form").addEventListener("submit", event => {
  event.preventDefault();
  const code = $("ws-manual-code").value;
  if (!code.trim()) return;
  $("ws-manual-code").value = "";
  verifyWorkshopCode(code);
});
$("ws-result-next").addEventListener("click", closeWorkshopResult);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeWorkshopResult();
});
$("phone-search").addEventListener("input", renderPhones);
$("phone-filter").addEventListener("change", renderPhones);
$("activity-search").addEventListener("input", renderActivity);
$("activity-filter").addEventListener("change", renderActivity);
$("reset-demo").addEventListener("click", () => {
  if (!confirm("Reset demo check-in and finance changes to the original sample data?")) return;
  try {
    window.YouthquakeFinanceStore.write(window.YouthquakeFinanceStore.initialData());
  } catch (error) {
    console.error("Could not reset finance demo data:", error);
    notify("Demo could not be reset. Check browser storage.");
    return;
  }
  participants = defaultPeople();
  staff = defaultStaff();
  selectedId = null;
  const saved = save([activityEntry("workspace", null, "Demo data reset")]);
  renderAll();
  window.dispatchEvent(new Event("finance-refresh"));
  if (saved) notify("Demo data has been reset.");
});
$("export-participants").addEventListener("click", () => downloadCsv("youthquake-participants.csv",
  ["ID", "Name", "Age", "Church", "Gender", "Shirt size", "Workshop day 1", "Workshop day 2", "Workshop day 3", "Workshop day 1 check-in", "Workshop day 2 check-in", "Workshop day 3 check-in", "Devotion group", "Team building group", "Remarks", "Emergency contact", "Status", "Needs attention", "Phone received", "No phone", "Shirt given", "Shirt pending", "Pack given", "Follow-up needed", "Follow-up details"],
  participants.map(p => [p.id, p.name, p.age, p.church, p.gender, p.shirt, ...p.workshops, ...p.workshopCheckIns.map(value => value || "Not checked in"), p.devotion, p.team, p.remarks, p.emergency, p.checkedIn ? "Checked in" : "Yet to arrive", needsAttention(p) ? "Yes" : "No", p.phoneReceived ? "Yes" : "No", p.noPhone ? "Yes" : "No", p.shirtGiven ? "Yes" : "No", p.shirtPending ? "Yes" : "No", p.packGiven ? "Yes" : "No", p.followUp ? "Yes" : "No", p.followUpNote])));
$("export-phones").addEventListener("click", () => downloadCsv("youthquake-phone-custody.csv",
  ["ID", "Name", "Phone description", "Storage location", "Collected at", "Phone status", "Returned at", "Check-in status", "Category"],
  allPeople().filter(p => p.phoneReceived).map(p => [p.id, p.name, p.phoneDescription, p.phoneLocation, p.phoneCollectedAt || "Not recorded", p.phoneReturnedAt ? "Returned" : "In custody", p.phoneReturnedAt, p.checkedIn ? "Checked in" : "Yet to arrive", categoryOf(p)])));
$("export-mentors").addEventListener("click", () => downloadCsv("youthquake-mentors.csv",
  ["ID", "Name", "Church", "Devotion group", "Departments", "Status", "Needs attention"],
  staff.filter(p => p.category === "Mentor").map(p => [p.id, p.name, p.church, p.devotion || "Unassigned", p.departments.join(", ") || "Unassigned", p.checkedIn ? "Checked in" : "Yet to arrive", needsAttention(p) ? "Yes" : "No"])));
$("export-guests").addEventListener("click", () => downloadCsv("youthquake-guests.csv",
  ["ID", "Name", "Category", "Church", "Status", "Needs attention"],
  staff.filter(p => p.category !== "Mentor").map(p => [p.id, p.name, p.category, p.church, p.checkedIn ? "Checked in" : "Yet to arrive", needsAttention(p) ? "Yes" : "No"])));
window.addEventListener("hashchange", () => {
  showPage();
  if (location.hash !== "#workshops") stopScanner();
});

$("login-form").addEventListener("submit", event => {
  event.preventDefault();
  if ($("login-username").value.trim() !== "demo" || $("login-password").value !== "demo") {
    $("login-error").hidden = false;
    return;
  }
  $("login-error").hidden = true;
  $("login-password").value = "";
  $("login-page").hidden = true;
  $("app-shell").hidden = false;
  $("workspace").focus();
});

$("sign-out").addEventListener("click", () => {
  stopScanner();
  closeWorkshopResult();
  $("app-shell").hidden = true;
  $("login-page").hidden = false;
  $("login-form").reset();
  $("login-error").hidden = true;
  $("login-username").focus();
});

$("today").textContent = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" }).format(new Date());
load();
renderAll();
showPage();

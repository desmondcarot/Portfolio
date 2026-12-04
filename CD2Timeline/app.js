// One object = one card. Times use HH:MM, with an exclusive end.
// Lanes: 0 above, 1 below, 2 above farther out, etc. Omit lane for automatic placement.
// Photo names refer to assets/<name>.jpg; the first is the card thumbnail. Empty pic/photos arrays are allowed.
const moments = [
  { start_time: "13:00", end_time: "13:15", lane: 0,
    title: "Drum repositioning", description: "Move the drum from level 1 to level 4.",
    pic: ["RJ", "Christopher", "Others if needed"], photos: ["music"] },
  { start_time: "13:15", end_time: "13:30", lane: 0,
    title: "Final inventory checks", description: "Check utensils, missing ingredients, and plastic bags.",
    pic: ["Whoever is available"], photos: ["shopping"] },
  { start_time: "13:30", end_time: "14:30", lane: 0,
    title: "Shopping at Lotus Paradigm", description: "Pick up cordial, lemon, ice, and any other supplies.",
    pic: ["Desmond", "Others"], photos: ["shopping"] },
  { start_time: "14:30", end_time: "16:00", lane: 1,
    title: "Prepare drinks", description: "Drink preparation continues. Others assist from 2:45 PM to 3:30 PM.",
    pic: ["Desmond", "Others"], photos: ["drinks"] },
  { start_time: "15:30", end_time: "16:00", lane: 0,
    title: "Table & chair setup", description: "",
    pic: ["EMC"], photos: ["table"] },
  { start_time: "16:00", end_time: "16:15", lane: 0,
    title: "Arrival", description: "SSMC arrives; the rest of the team will probably arrive too.",
    pic: ["SSMC","Klang Wesley","EMC"], photos: ["music"] },
  { start_time: "16:00", end_time: "16:15", lane: 1,
    title: "AV setup", description: "",
    pic: ["EMC"], photos: ["music"] },
  { start_time: "16:15", end_time: "16:30", lane: 0,
    title: "Soundcheck & final run-through", description: "",
    pic: ["SSMC", "Zhan", "Ellie"], photos: ["music"] },
  { start_time: "16:30", end_time: "17:00", lane: 0,
    title: "Registration preparation", description: "",
    pic: ["Klang Wesley"], photos: ["gifts"] },
  { start_time: "16:30", end_time: "17:00", lane: 1,
    title: "Icebreaker preparation", description: "",
    pic: ["Klang Wesley"], photos: ["gifts"] },
  { start_time: "16:00", end_time: "16:45", lane: 2,
    title: "Standby gift check", description: "",
    pic: ["SSMC / Klang (Mabel)"], photos: ["gifts"] },
  { start_time: "16:45", end_time: "17:00", lane: 2,
    title: "Photography preparation", description: "",
    pic: ["SSMC / Klang (Mabel)"], photos: ["christmas"] },
  { start_time: "17:00", end_time: "17:30", lane: 0,
    title: "Registration & arrival", description: "",
    pic: ["Klang Wesley"], photos: ["christmas"] },
  { start_time: "17:00", end_time: "17:15", lane: 1,
    title: "Ushering & social interactions", description: "Help guests settle into seats, socialize, and extend invitations.",
    pic: ["RJ", "Christopher", "Joash", "Everyone available"], photos: ["christmas"] },
  { start_time: "17:00", end_time: "17:15", lane: 2,
    title: "Food delivery", description: "Store the food in the kitchen.",
    pic: ["EMC"], photos: ["christmas"] },
  { start_time: "17:15", end_time: "17:30", lane: 1,
    title: "Settling into seats", description: "",
    pic: ["EMC"], photos: ["table"] },
  { start_time: "17:30", end_time: "17:45", lane: 0,
    title: "Housekeeping & icebreaker", description: "Housekeeping announcements and a chance to break the ice.",
    pic: ["Joseph Sam", "Klang Wesley"], photos: ["christmas"] },
  { start_time: "17:45", end_time: "18:00", lane: 0,
    title: "Games", description: "",
    pic: ["Klang Wesley"], photos: ["table"] },
  { start_time: "17:45", end_time: "18:00", lane: 1,
    title: "Dining preparation", description: "Move tables and prepare the food.",
    pic: ["Desmond", "Others"], photos: ["table"] },
  { start_time: "18:00", end_time: "18:15", lane: 0,
    title: "Grace", description: "",
    pic: ["Pastor Ashok (if available)"], photos: ["table"] },
  { start_time: "18:00", end_time: "18:45", lane: 1,
    title: "Feast", description: "",
    pic: ["Everyone"], photos: ["table"] },
  { start_time: "18:15", end_time: "18:45", lane: 2,
    title: "Food, drinks & tidiness duty", description: "",
    pic: ["Desmond", "Joseph","Everyone available"], photos: ["table"] },
  { start_time: "18:45", end_time: "19:00", lane: 0,
    title: "Wrap dinner", description: "Finish meals, clear and tidy the dining area, and transition to the worship and message setup.",
    pic: ["Everyone"], photos: ["table"] },
  { start_time: "18:45", end_time: "19:00", lane: 1,
    title: "Crowd control", description: "",
    pic: ["Joseph"], photos: ["table"] },
  { start_time: "18:45", end_time: "19:00", lane: 2,
    title: "Clear tables?", description: "Tentative in the run-of-show.",
    pic: ["EMC"], photos: ["table"] },
  { start_time: "19:00", end_time: "19:15", lane: 0,
    title: "Worship", description: "",
    pic: ["SSMC"], photos: ["music"] },
  { start_time: "19:15", end_time: "19:30", lane: 0,
    title: "Speaker introduction", description: "",
    pic: ["Andrew"], photos: ["christmas"] },
  { start_time: "19:15", end_time: "19:45", lane: 1,
    title: "Christmas message", description: "Christmas, Coming Together.",
    pic: ["Aunty Rosalind"], photos: ["christmas"] },
  { start_time: "19:30", end_time: "20:00", lane: 0,
    title: "Gift exchange & closing", description: "",
    pic: ["Joseph"], photos: ["gifts"] },
  { start_time: "20:00", end_time: "20:15", lane: 0,
    title: "Love gift", description: "",
    pic: ["Joseph"], photos: ["christmas"] },
  { start_time: "20:00", end_time: "20:15", lane: 1,
    title: "CD2 announcement", description: "",
    pic: ["Joseph"], photos: ["christmas"] },
  { start_time: "20:00", end_time: "20:15", lane: 2,
    title: "Photo session?", description: "Tentative in the run-of-show.",
    pic: ["Jehann"], photos: ["christmas"] },
  { start_time: "20:15", end_time: "21:00", lane: 2,
    title: "Goodbye & cleanup", description: "Time to say goodbye and clean up. Cleanup is scheduled until 9:00 PM.",
    pic: [], photos: ["table"] }
];

function formatTime(value) {
  const [hour, minute] = value.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}
const phases = ["Preparation", "Welcome", "Celebration", "Goodbye"];
const timelineDate = "2026-12-05";
const timelineTimeZone = "Asia/Kuala_Lumpur";
const startOfDay = 13 * 60;
const endOfDay = 21 * 60;
function minutes(value) {
  const [hour, minute] = value.split(":").map(Number);
  return hour * 60 + minute;
}
function timeFromMinutes(value) {
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}
function phaseFor(time) {
  if (time < 17 * 60) return 0;
  if (time < 18 * 60) return 1;
  if (time < 20 * 60 + 15) return 2;
  return 3;
}
const photoDescriptions = {
  christmas: "Christmas foliage and winter berries",
  shopping: "Fresh produce at a grocery store",
  drinks: "A refreshing drink, ready to serve",
  music: "A microphone ready for music and speaking",
  table: "A beautifully arranged gathering space",
  gifts: "Christmas gifts wrapped for the season"
};
function buildActivities(schedule) {
  return schedule.map((moment, id) => {
    if (Object.hasOwn(moment, "tasks")) {
      throw new Error(`"${moment.title}": use one flat object per card, not nested tasks.`);
    }
    if (typeof moment.title !== "string" || !moment.title.trim()) {
      throw new Error("Each card must have a non-empty title.");
    }
    for (const field of ["start_time", "end_time"]) {
      if (typeof moment[field] !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(moment[field])) {
        throw new Error(`"${moment.title}": ${field} must use 24-hour HH:MM format.`);
      }
    }
    const start = minutes(moment.start_time);
    const end = minutes(moment.end_time);
    if (end <= start) throw new Error(`"${moment.title}": end_time must be after start_time.`);
    if (start < startOfDay || end > endOfDay) {
      throw new Error(`"${moment.title}": times must be within ${timeFromMinutes(startOfDay)}-${timeFromMinutes(endOfDay)}.`);
    }
    if (moment.lane !== undefined && (!Number.isSafeInteger(moment.lane) || moment.lane < 0)) {
      throw new Error(`"${moment.title}": lane must be a non-negative integer, or omitted.`);
    }
    if (typeof moment.description !== "string") {
      throw new Error(`"${moment.title}": description must be a string (use "" if empty).`);
    }
    for (const field of ["pic", "photos"]) {
      if (!Array.isArray(moment[field]) || moment[field].some(value => typeof value !== "string" || !value.trim())) {
        throw new Error(`"${moment.title}": ${field} must be an array of non-empty strings (use [] if empty).`);
      }
    }
    return { ...moment, id, start, end, phase: phaseFor(start), requestedLane: moment.lane };
  }).sort((a, b) => a.start - b.start);
}
function assignActivityLanes(items) {
  const lanes = [];
  const overlaps = (a, b) => a.start < b.end && b.start < a.end;
  function place(activity, lane) {
    const occupants = lanes[lane] || [];
    const conflict = occupants.find(other => overlaps(activity, other));
    if (conflict) {
      throw new Error(`Lane ${lane} conflict: "${activity.title}" (${timeFromMinutes(activity.start)}-${timeFromMinutes(activity.end)}) overlaps "${conflict.title}" (${timeFromMinutes(conflict.start)}-${timeFromMinutes(conflict.end)}).`);
    }
    occupants.push(activity);
    lanes[lane] = occupants;
    activity.lane = lane;
  }
  // Reserve explicit lanes first, including later events, before placing automatic cards.
  items.filter(activity => activity.requestedLane !== undefined).forEach(activity => place(activity, activity.requestedLane));
  items.filter(activity => activity.requestedLane === undefined).sort((a, b) => a.start - b.start).forEach(activity => {
    let lane = lanes.findIndex(occupants => !occupants || occupants.every(other => !overlaps(activity, other)));
    if (lane === -1) lane = lanes.length;
    place(activity, lane);
  });
  return lanes.length;
}
const activities = buildActivities(moments);
const laneCount = assignActivityLanes(activities);

function ownerSummary(activity) {
  return activity.pic.length ? activity.pic.join(", ") : "PIC not specified";
}
function addOwners(container, owners) {
  container.replaceChildren();
  const names = owners.length ? owners : ["PIC not specified in the run-of-show"];
  names.forEach(name => {
    const chip = document.createElement("span");
    chip.className = "owner";
    chip.textContent = name;
    container.append(chip);
  });
}
function createPhoto(name) {
  const img = document.createElement("img");
  img.src = `assets/${name}.jpg`;
  img.alt = `${photoDescriptions[name] || name} (illustrative)`;
  img.width = 1000;
  img.height = 750;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    const note = document.createElement("span");
    note.className = "image-unavailable";
    note.textContent = "Illustrative photo unavailable";
    img.replaceWith(note);
  });
  return img;
}
const viewport = document.getElementById("time-viewport");
const chart = document.getElementById("time-canvas");
const dialog = document.getElementById("activity-dialog");
const quarterWidth = () => parseFloat(getComputedStyle(chart).getPropertyValue("--quarter"));
function openActivity(activity) {
  document.querySelectorAll(".time-event").forEach(box => box.classList.toggle("is-selected", Number(box.dataset.id) === activity.id));
  document.getElementById("activity-title").textContent = activity.title;
  document.getElementById("activity-phase").textContent = phases[activity.phase];
  document.getElementById("activity-time").textContent = `${formatTime(timeFromMinutes(activity.start))} - ${formatTime(timeFromMinutes(activity.end))} / ${activity.end - activity.start} minutes`;
  addOwners(document.getElementById("activity-owners"), activity.pic);
  const photos = document.getElementById("activity-photo");
  photos.replaceChildren(...activity.photos.map(createPhoto));
  photos.hidden = !activity.photos.length;
  photos.scrollLeft = 0;
  const description = document.getElementById("activity-description");
  description.replaceChildren();
  if (activity.description) {
    const p = document.createElement("p");
    p.textContent = activity.description;
    description.append(p);
  }
  const concurrent = activities.filter(other => other.id !== activity.id && other.start < activity.end && other.end > activity.start);
  const concurrentList = document.getElementById("concurrent-activities");
  concurrentList.replaceChildren();
  concurrent.forEach(other => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "concurrent-link";
    button.textContent = `${other.title} / ${formatTime(timeFromMinutes(Math.max(other.start, activity.start)))} - ${formatTime(timeFromMinutes(Math.min(other.end, activity.end)))}`;
    button.addEventListener("click", () => {
      openActivity(other);
      dialog.scrollTop = 0;
      document.querySelector(".dialog-close").focus();
    });
    concurrentList.append(button);
  });
  if (!concurrent.length) concurrentList.textContent = "No other scheduled activities in this time slot.";
  if (!dialog.open) dialog.showModal();
}

const aboveLanes = Math.ceil(laneCount / 2);
const belowLanes = Math.floor(laneCount / 2);
chart.style.setProperty("--above-lanes", aboveLanes);
chart.style.setProperty("--below-lanes", belowLanes);
const axis = document.createElement("div");
axis.className = "shared-time-line";
axis.setAttribute("aria-label", "Time from 1:00 PM to 9:00 PM");
for (let time = startOfDay; time <= endOfDay; time += 15) {
  const tick = document.createElement("span");
  tick.className = `axis-tick ${time % 60 === 0 ? "hour-tick" : ""} ${time === endOfDay ? "last-tick" : ""}`;
  tick.style.left = `calc(var(--quarter) * ${(time - startOfDay) / 15})`;
  tick.textContent = time % 60 === 0 ? formatTime(timeFromMinutes(time)) : `:${String(time % 60).padStart(2, "0")}`;
  axis.append(tick);
}
chart.append(axis);
activities.forEach(activity => {
  const above = activity.lane % 2 === 0;
  const depth = Math.floor(activity.lane / 2);
  const box = document.createElement("button");
  box.type = "button";
  box.className = `time-event phase-${activity.phase} ${above ? "above-line" : "below-line"} ${activity.title.includes("?") || activity.title.includes("exercise") ? "is-tentative" : ""}`;
  box.dataset.id = activity.id;
  box.dataset.start = activity.start;
  box.dataset.end = activity.end;
  box.dataset.lane = activity.lane;
  box.style.left = `calc(var(--lead) + var(--quarter) * ${(activity.start - startOfDay) / 15} + 5px)`;
  box.style.width = `calc(var(--quarter) * ${(activity.end - activity.start) / 15} - 10px)`;
  box.style.top = above
    ? `calc(var(--axis-y) - var(--pitch) * ${depth + 1})`
    : `calc(var(--axis-y) + 48px + var(--pitch) * ${depth})`;
  const content = document.createElement("span");
  content.className = "event-content";
  const meta = document.createElement("span");
  meta.className = "event-meta";
  meta.textContent = `${formatTime(timeFromMinutes(activity.start))} - ${formatTime(timeFromMinutes(activity.end))}`;
  const title = document.createElement("strong");
  title.className = "event-title";
  title.textContent = activity.title;
  const owner = document.createElement("span");
  owner.className = "event-owner";
  owner.textContent = ownerSummary(activity);
  if (activity.photos.length) content.append(createPhoto(activity.photos[0]));
  content.append(meta, title, owner);
  box.append(content);
  box.setAttribute("aria-label", `${activity.title}, ${formatTime(timeFromMinutes(activity.start))} to ${formatTime(timeFromMinutes(activity.end))}, ${ownerSummary(activity)}. Show details.`);
  box.title = box.getAttribute("aria-label");
  box.addEventListener("click", () => openActivity(activity));
  chart.append(box);
});
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        reveal.unobserve(entry.target);
      }
    });
  }, { root: viewport, rootMargin: "0px 100px", threshold: 0.02 });
  chart.querySelectorAll(".time-event").forEach(box => reveal.observe(box));
}
const printSchedule = document.getElementById("print-schedule");
activities.forEach(activity => {
  const section = document.createElement("section");
  const heading = document.createElement("h3");
  heading.textContent = `${formatTime(activity.start_time)} - ${formatTime(activity.end_time)}`;
  section.append(heading);
  const p = document.createElement("p");
  p.textContent = `${activity.title}. ${activity.description} PIC: ${activity.pic.join(", ") || "Not specified"}`;
  section.append(p);
  printSchedule.append(section);
});

const scrollBehavior = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const clockTime = document.getElementById("clock-time");
const viewedEvents = document.getElementById("viewed-events");
const actualTimeLine = document.getElementById("actual-time-line");
const actualTimeFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: timelineTimeZone,
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
});
let clockQueued = false;
let lastClockTime = null;
let lastViewedEvents = null;
function viewedTime() {
  const lead = parseFloat(getComputedStyle(chart).getPropertyValue("--lead"));
  const position = viewport.scrollLeft + viewport.clientWidth / 2 - lead;
  return Math.max(startOfDay, Math.min(endOfDay, startOfDay + position / quarterWidth() * 15));
}
function digitalTime(time) {
  const hour = Math.floor(time / 60);
  return `${String(hour % 12 || 12).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}${hour >= 12 ? "PM" : "AM"}`;
}
function updateViewedDetails(time) {
  const active = activities.filter(activity => activity.start <= time && time < activity.end);
  const key = active.map(activity => activity.id).join(",");
  if (key === lastViewedEvents) return;
  lastViewedEvents = key;
  viewedEvents.replaceChildren();
  active.forEach(activity => {
    const detail = document.createElement("article");
    detail.className = "viewed-event";
    const title = document.createElement("button");
    title.type = "button";
    title.textContent = activity.title;
    title.addEventListener("click", () => openActivity(activity));
    detail.append(title);
    if (activity.description) {
      const description = document.createElement("p");
      description.className = "viewed-description";
      description.textContent = activity.description;
      detail.append(description);
    }
    const owners = document.createElement("p");
    owners.className = "viewed-owners";
    owners.textContent = `PIC: ${activity.pic.join(", ") || "Not specified in the run-of-show"}`;
    detail.append(owners);
    viewedEvents.append(detail);
  });
  if (!active.length) {
    const note = document.createElement("p");
    note.textContent = time >= endOfDay ? "The run-of-show is complete." : "No activities scheduled at this time.";
    viewedEvents.append(note);
  }
}
function updateActualTime(now = new Date()) {
  const parts = Object.fromEntries(actualTimeFormatter.formatToParts(now).filter(part => part.type !== "literal").map(part => [part.type, part.value]));
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  const time = Number(parts.hour) * 60 + Number(parts.minute) + Number(parts.second) / 60;
  actualTimeLine.hidden = date !== timelineDate || time < startOfDay || time > endOfDay;
  if (actualTimeLine.hidden) return;
  actualTimeLine.style.left = `calc(var(--lead) + var(--quarter) * ${(time - startOfDay) / 15})`;
  actualTimeLine.setAttribute("aria-label", `Actual current time in Malaysia: ${digitalTime(Math.floor(time))}`);
}
function updateClock() {
  clockQueued = false;
  const preciseTime = viewedTime();
  const time = Math.floor(preciseTime + 0.0000001);
  if (time !== lastClockTime) {
    lastClockTime = time;
    clockTime.textContent = digitalTime(time);
    clockTime.dateTime = `${timelineDate}T${timeFromMinutes(time)}:00+08:00`;
  }
  updateViewedDetails(preciseTime + 0.0000001);
}
viewport.addEventListener("scroll", () => {
  if (!clockQueued) {
    clockQueued = true;
    requestAnimationFrame(updateClock);
  }
}, { passive: true });
let currentQuarter = quarterWidth();
function resizeTimeline() {
  const timePosition = viewport.scrollLeft / currentQuarter;
  currentQuarter = quarterWidth();
  chart.style.setProperty("--lead", `${viewport.clientWidth / 2}px`);
  chart.style.setProperty("--tail", `${viewport.clientWidth / 2}px`);
  viewport.scrollLeft = timePosition * currentQuarter;
  updateClock();
}
viewport.addEventListener("wheel", event => {
  if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1);
  const maximum = viewport.scrollWidth - viewport.clientWidth;
  if ((delta > 0 && viewport.scrollLeft < maximum - 1) || (delta < 0 && viewport.scrollLeft > 1)) {
    event.preventDefault();
    viewport.scrollLeft = Math.max(0, Math.min(maximum, viewport.scrollLeft + delta));
  }
}, { passive: false });
viewport.addEventListener("keydown", event => {
  if (event.target !== viewport || event.ctrlKey || event.altKey || event.metaKey) return;
  const offsets = { ArrowLeft: -quarterWidth(), ArrowRight: quarterWidth(), PageUp: -quarterWidth() * 4, PageDown: quarterWidth() * 4 };
  if (Object.hasOwn(offsets, event.key)) {
    event.preventDefault();
    viewport.scrollBy({ left: offsets[event.key], behavior: scrollBehavior() });
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    viewport.scrollTo({ left: event.key === "Home" ? 0 : viewport.scrollWidth - viewport.clientWidth, behavior: scrollBehavior() });
  }
});
let drag = null;
viewport.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest(".time-event")) return;
  drag = { pointerId: event.pointerId, x: event.clientX, left: viewport.scrollLeft };
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add("is-dragging");
});
viewport.addEventListener("pointermove", event => {
  if (drag && drag.pointerId === event.pointerId) viewport.scrollLeft = drag.left + drag.x - event.clientX;
});
function stopDragging() {
  drag = null;
  viewport.classList.remove("is-dragging");
}
viewport.addEventListener("pointerup", stopDragging);
viewport.addEventListener("pointercancel", stopDragging);
viewport.addEventListener("lostpointercapture", stopDragging);
if ("ResizeObserver" in window) new ResizeObserver(resizeTimeline).observe(viewport);
else window.addEventListener("resize", resizeTimeline);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => document.querySelectorAll(".time-event").forEach(box => box.classList.remove("is-selected")));
resizeTimeline();
updateActualTime();
setInterval(() => updateActualTime(), 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateActualTime();
});

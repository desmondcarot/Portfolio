const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const source = readFileSync(join(__dirname, "app.js"), "utf8");
const { buildActivities, assignActivityLanes, activities, moments } = runInNewContext(
  `${source.slice(0, source.indexOf('const viewport ='))}
  ;({ buildActivities, assignActivityLanes, activities, moments });`
);
const moment = (title, start_time, end_time, lane) => ({
  title, start_time, end_time, lane, description: "", pic: [], photos: ["table"]
});

test("explicit times support non-quarter-hour durations and lanes", () => {
  const items = buildActivities([moment("Check microphones", "13:07", "13:26", 2)]);
  const count = assignActivityLanes(items);
  assert.equal(items[0].start, 787);
  assert.equal(items[0].end, 806);
  assert.equal(items[0].end - items[0].start, 19);
  assert.equal(items[0].lane, 2);
  assert.equal(count, 3);
});

test("overlapping explicit lanes throw with the conflicting names and times", () => {
  const items = buildActivities([
    moment("Soundcheck", "14:02", "14:28", 1),
    moment("Games", "14:17", "14:40", 1)
  ]);
  assert.throws(() => assignActivityLanes(items),
    /Lane 1 conflict: "Games" \(14:17-14:40\) overlaps "Soundcheck" \(14:02-14:28\)/);
});

test("back-to-back cards can share an explicit lane", () => {
  const items = buildActivities([
    moment("Soundcheck", "14:02", "14:17", 0),
    moment("Games", "14:17", "14:40", 0)
  ]);
  assert.equal(assignActivityLanes(items), 1);
  assert.equal(items[0].lane, items[1].lane);
});

test("automatic cards respect later explicit reservations and reuse free lanes", () => {
  const items = buildActivities([
    moment("Fixed event", "14:05", "14:20", 0),
    moment("Earlier automatic event", "13:57", "14:10"),
    moment("Later automatic event", "14:20", "14:31")
  ]);
  assignActivityLanes(items);
  assert.equal(items.find(item => item.title === "Fixed event").lane, 0);
  assert.equal(items.find(item => item.title === "Earlier automatic event").lane, 1);
  assert.equal(items.find(item => item.title === "Later automatic event").lane, 0);
});

test("nested tasks are rejected instead of silently ignoring their titles", () => {
  const entry = moment("Welcome", "17:03", "17:22", 2);
  entry.tasks = [{ title: "Ushering", details: "", owners: [] }];
  assert.throws(() => buildActivities([entry]), /one flat object per card, not nested tasks/);
});

test("one object stays one card even for adjacent identical titles on the same lane", () => {
  const items = buildActivities([
    moment("Registration", "17:00", "17:12", 0),
    moment("Registration", "17:12", "17:29", 0)
  ]);
  assignActivityLanes(items);
  assert.equal(items.length, 2);
  assert.equal(items[0].lane, 0);
  assert.equal(items[1].lane, 0);
  assert.equal(items[0].end, 1032);
  assert.equal(items[1].start, 1032);
});

test("flat card titles, descriptions, PICs and multiple photos are preserved without aliases", () => {
  const first = moment("Set up tables", "14:30", "14:47");
  const second = moment("Set up tables", "14:47", "15:04");
  first.description = "Arrange tables.";
  first.pic = ["First team"];
  first.photos = ["table", "christmas"];
  second.description = "Arrange chairs.";
  second.pic = ["Second team"];
  second.photos = [];
  const items = buildActivities([second, first]);
  assert.equal(items.length, 2);
  assert.equal(items[0].start, 870);
  assert.equal(items[1].end, 904);
  assert.equal(items[0].title, "Set up tables");
  assert.equal(items[0].description, "Arrange tables.");
  assert.equal(items[1].pic[0], "Second team");
  assert.equal(items[0].photos.length, 2);
  assert.equal(items[0].photos[1], "christmas");
  assert.equal(items[1].photos.length, 0);
  assert.equal(Object.hasOwn(items[0], "segments"), false);
});

test("invalid flat content fields throw descriptive errors", () => {
  for (const [field, value, message] of [
    ["title", "", /non-empty title/],
    ["description", undefined, /description must be a string/],
    ["pic", "First team", /pic must be an array/],
    ["pic", [""], /pic must be an array/],
    ["photos", "table", /photos must be an array/],
    ["photos", [null], /photos must be an array/]
  ]) {
    const entry = moment("Welcome", "17:03", "17:22");
    entry[field] = value;
    assert.throws(() => buildActivities([entry]), message);
  }
});

test("malformed times, reversed intervals and invalid lanes throw", () => {
  for (const [entry, message] of [
    [moment("Invalid", "13:60", "14:00"), /start_time must use/],
    [moment("Invalid", "13:00", undefined), /end_time must use/],
    [moment("Invalid", "14:00", "13:59"), /end_time must be after/],
    [moment("Invalid", "13:00", "13:00"), /end_time must be after/],
    [moment("Invalid", "12:59", "13:15"), /times must be within/],
    [moment("Invalid", "13:00", "13:15", -1), /lane must be/],
    [moment("Invalid", "13:00", "13:15", 1.5), /lane must be/],
    [moment("Invalid", "13:00", "13:15", null), /lane must be/]
  ]) {
    assert.throws(() => buildActivities([entry]), message);
  }
});

test("migrated schedule keeps all activity durations and has no lane collisions", () => {
  assert.equal(activities.length, moments.length);
  assert.equal(activities.length, 35);
  for (const [title, start, end] of [
    ["Shopping at Lotus Paradigm", 810, 870],
    ["Prepare drinks", 870, 960],
    ["Table & chair setup", 930, 960],
    ["Registration preparation", 990, 1020],
    ["Feast", 1080, 1125],
    ["Christmas message", 1155, 1185],
    ["Gift exchange & closing", 1170, 1200],
    ["Goodbye & cleanup", 1215, 1260]
  ]) {
    const activity = activities.find(item => item.title === title);
    assert.ok(activity, title);
    assert.equal(activity.start, start, title);
    assert.equal(activity.end, end, title);
  }
  assert.equal(activities.find(item => item.title === "Goodbye & cleanup").lane, 2);
  for (const a of activities) {
    for (const b of activities) {
      if (a.id !== b.id && a.lane === b.lane) {
        assert.ok(a.end <= b.start || b.end <= a.start, `${a.title} conflicts with ${b.title}`);
      }
    }
  }
});

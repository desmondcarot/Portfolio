"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function createStore() {
  const values = new Map();
  const localStorage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value)
  };
  const context = { window: {}, localStorage };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "finance-store.js"), "utf8"), context);
  return { store: context.window.YouthquakeFinanceStore, values };
}

test("payment and claim reviews persist without modifying sample defaults", () => {
  const { store } = createStore();
  const data = store.read();
  data.payments[1].status = "confirmed";
  data.expenses[1].status = "rejected";
  store.write(data);
  assert.equal(store.read().payments[1].status, "confirmed");
  assert.equal(store.read().expenses[1].status, "rejected");
  assert.equal(store.initialData().payments[1].status, "pending");
});

test("invalid saved finance data is surfaced rather than replaced", () => {
  const { store, values } = createStore();
  values.set(store.key, '{"payments":[],"expenses":"invalid"}');
  assert.throws(() => store.read(), /Invalid saved finance data/);
  assert.equal(values.get(store.key), '{"payments":[],"expenses":"invalid"}');
});

test("invalid amounts cannot be persisted", () => {
  const { store, values } = createStore();
  const data = store.read();
  data.expenses[0].amount = 1.5;
  assert.throws(() => store.write(data), /Invalid finance data/);
  assert.equal(values.has(store.key), false);
});

"use strict";

(function (root) {
  const key = "youthquake-finance-demo-v1";
  const initialData = () => ({
    payments: [
      { id: "YQ-001", name: "Alex Carter", amount: 30000, method: "Bank transfer", receipt: true, status: "confirmed", note: "" },
      { id: "YQ-002", name: "Jamie Brooks", amount: 30000, method: "TNG eWallet", receipt: true, status: "pending", note: "" },
      { id: "YQ-003", name: "Morgan Reed", amount: 30000, method: "Bank transfer", receipt: false, status: "follow-up", note: "Receipt not provided" }
    ],
    expenses: [
      { id: "EXP-DEMO-1", claimant: "Jordan Ellis", description: "Sample programme materials", amount: 4500, receipt: "Sample receipt", status: "approved" },
      { id: "EXP-DEMO-2", claimant: "Taylor Morgan", description: "Sample supplies", amount: 2500, receipt: "", status: "pending" }
    ]
  });
  const validText = value => typeof value === "string";
  const validAmount = value => Number.isSafeInteger(value) && value > 0 && value <= 100000000;
  const validData = data => data && Array.isArray(data.payments) && Array.isArray(data.expenses) &&
    data.payments.every(p => p && validText(p.id) && validText(p.name) && validAmount(p.amount) &&
      validText(p.method) && typeof p.receipt === "boolean" &&
      ["pending", "follow-up", "confirmed"].includes(p.status) && validText(p.note)) &&
    data.expenses.every(e => e && validText(e.id) && validText(e.claimant) && validText(e.description) &&
      validAmount(e.amount) && validText(e.receipt) && ["pending", "approved", "rejected"].includes(e.status));

  function read() {
    const saved = localStorage.getItem(key);
    if (saved === null) return initialData();
    const data = JSON.parse(saved);
    if (!validData(data)) throw new Error("Invalid saved finance data");
    return data;
  }

  function write(data) {
    if (!validData(data)) throw new Error("Invalid finance data");
    localStorage.setItem(key, JSON.stringify(data));
  }

  root.YouthquakeFinanceStore = { key, read, write, initialData };
})(window);

"use strict";

(function () {
  const store = window.YouthquakeFinanceStore;
  const byId = id => document.getElementById(id);
  const money = cents => `RM ${(cents / 100).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const paymentLabels = { pending: "Awaiting review", "follow-up": "Follow-up", confirmed: "Confirmed" };
  const expenseLabels = { pending: "Pending", approved: "Approved", rejected: "Rejected" };

  function showError(error) {
    console.error("Finance demo error:", error);
    const message = byId("finance-error");
    message.textContent = "Finance data could not be loaded or saved. Check browser storage and try again; existing data has not been reset.";
    message.hidden = false;
  }

  function render() {
    try {
      const data = store.read();
      byId("finance-error").hidden = true;
      const income = data.payments.filter(p => p.status === "confirmed").reduce((sum, p) => sum + p.amount, 0);
      const outstanding = data.payments.filter(p => p.status !== "confirmed").reduce((sum, p) => sum + p.amount, 0);
      const expenses = data.expenses.filter(e => e.status === "approved").reduce((sum, e) => sum + e.amount, 0);
      byId("finance-income").textContent = money(income);
      byId("finance-outstanding").textContent = money(outstanding);
      byId("finance-expenses").textContent = money(expenses);
      byId("finance-net").textContent = money(income - expenses);
      const filter = byId("finance-payment-filter").value;
      const payments = data.payments.filter(p => filter === "all" || p.status === filter);
      byId("finance-payments").innerHTML = payments.length ? payments.map(p => `<tr>
        <td><strong>${escape(p.name)}</strong><small>${escape(p.id)}</small></td>
        <td>${money(p.amount)}<small>${escape(p.method)}</small></td>
        <td>${p.receipt ? "Receipt selected (simulated)" : "No receipt selected"}<small>Image unavailable in demo</small></td>
        <td><span class="finance-status">${paymentLabels[p.status]}</span></td>
        <td><label class="visually-hidden" for="note-${escape(p.id)}">Follow-up note for ${escape(p.name)}</label><input id="note-${escape(p.id)}" class="finance-note" data-payment-note="${escape(p.id)}" value="${escape(p.note)}" maxlength="200" placeholder="Add a note"></td>
        <td><div class="finance-actions">
          ${p.status !== "confirmed" ? `<button type="button" data-payment-action="confirmed" data-id="${escape(p.id)}">Confirm</button><button type="button" data-payment-action="follow-up" data-id="${escape(p.id)}">${p.status === "follow-up" ? "Save note" : "Flag follow-up"}</button>` : `<button type="button" data-payment-action="pending" data-id="${escape(p.id)}">Undo confirmation</button>`}
        </div></td></tr>`).join("") : '<tr><td colspan="6" class="empty-state">No payments match this filter.</td></tr>';
      byId("finance-claims").innerHTML = data.expenses.length ? data.expenses.map(e => `<tr>
        <td><strong>${escape(e.description)}</strong><small>${escape(e.claimant)} · ${escape(e.id)}</small><small>${e.receipt ? `Receipt reference: ${escape(e.receipt)}` : "No receipt reference"}</small></td>
        <td>${money(e.amount)}</td><td><span class="finance-status">${expenseLabels[e.status]}</span></td>
        <td><div class="finance-actions">${e.status === "pending" ? `<button type="button" data-claim-action="approved" data-id="${escape(e.id)}">Approve</button><button type="button" data-claim-action="rejected" data-id="${escape(e.id)}">Reject</button>` : `<button type="button" data-claim-action="pending" data-id="${escape(e.id)}">Reopen</button>`}</div></td></tr>`).join("") : '<tr><td colspan="4" class="empty-state">No expense claims yet.</td></tr>';
    } catch (error) {
      showError(error);
    }
  }

  byId("finance-payment-filter").addEventListener("change", render);
  byId("finance-payments").addEventListener("click", event => {
    const button = event.target.closest("[data-payment-action]");
    if (!button) return;
    try {
      const data = store.read();
      const payment = data.payments.find(p => p.id === button.dataset.id);
      if (!payment) throw new Error("Payment no longer exists");
      const note = Array.from(byId("finance-payments").querySelectorAll("[data-payment-note]")).find(input => input.dataset.paymentNote === payment.id).value.trim();
      if (button.dataset.paymentAction === "follow-up" && !note) {
        notify("Add a follow-up note before flagging this payment.");
        return;
      }
      payment.status = button.dataset.paymentAction;
      payment.note = note;
      store.write(data);
      render();
      notify("Payment review saved.");
    } catch (error) {
      showError(error);
    }
  });
  byId("finance-claims").addEventListener("click", event => {
    const button = event.target.closest("[data-claim-action]");
    if (!button) return;
    try {
      const data = store.read();
      const claim = data.expenses.find(e => e.id === button.dataset.id);
      if (!claim) throw new Error("Claim no longer exists");
      claim.status = button.dataset.claimAction;
      store.write(data);
      render();
      notify("Claim review saved.");
    } catch (error) {
      showError(error);
    }
  });
  byId("finance-claim-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const claimant = fields.get("claimant").trim();
    const description = fields.get("description").trim();
    const amountText = fields.get("amount");
    if (!claimant || !description || !/^\d+(?:\.\d{1,2})?$/.test(amountText)) {
      notify("Enter a name, description and valid amount with at most two decimal places.");
      return;
    }
    const amount = Math.round(Number(amountText) * 100);
    if (!Number.isSafeInteger(amount) || amount < 1 || amount > 100000000) {
      notify("Enter an amount between RM 0.01 and RM 1,000,000.00.");
      return;
    }
    try {
      const data = store.read();
      let id;
      do { id = `EXP-DEMO-${Date.now()}-${Math.floor(Math.random() * 1000000)}`; }
      while (data.expenses.some(e => e.id === id));
      data.expenses.push({ id, claimant, description, amount, receipt: fields.get("receipt").trim(), status: "pending" });
      store.write(data);
      form.reset();
      render();
      notify("Demo claim submitted for review.");
    } catch (error) {
      showError(error);
    }
  });
  window.addEventListener("storage", event => { if (event.key === store.key || event.key === null) render(); });
  window.addEventListener("finance-refresh", render);
  render();
})();

"use strict";

const form = document.getElementById("registration-form");
const thankYouCard = document.getElementById("thank-you-card");
const thankYouName = document.getElementById("thank-you-name");
const sections = Array.from(form.querySelectorAll(".form-section"));
const stepItems = Array.from(form.querySelectorAll(".step-list li"));
const progressLabel = document.getElementById("step-progress-label");
const progress = document.getElementById("step-progress");
const progressFill = document.getElementById("step-progress-fill");
const backButton = document.getElementById("back-button");
const continueButton = document.getElementById("continue-button");
const submitButton = document.getElementById("submit-button");
const paymentMethods = Array.from(form.querySelectorAll('input[name="paymentMethod"]'));
const bankInstructions = document.getElementById("bank-instructions");
const tngInstructions = document.getElementById("tng-instructions");
const paymentReference = document.getElementById("payment-reference");
const paymentProof = document.getElementById("payment-proof");
const paymentUploadStatus = document.getElementById("payment-upload-status");
const workshopFields = Array.from(form.querySelectorAll(".workshop-field"));
let currentStep = 0;

paymentReference.textContent = `YQ-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;

function renderStep() {
  const title = sections[currentStep].querySelector("legend strong").textContent;

  sections.forEach((section, index) => {
    section.hidden = index !== currentStep;
    stepItems[index].classList.toggle("is-current", index === currentStep);
    stepItems[index].classList.toggle("is-complete", index < currentStep);

    if (index === currentStep) {
      stepItems[index].setAttribute("aria-current", "step");
    } else {
      stepItems[index].removeAttribute("aria-current");
    }
  });

  progressLabel.textContent = `Step ${currentStep + 1} of ${sections.length} — ${title}`;
  progress.setAttribute("aria-valuenow", String(currentStep + 1));
  progress.setAttribute("aria-valuetext", `Step ${currentStep + 1} of ${sections.length}: ${title}`);
  progressFill.style.width = `${((currentStep + 1) / sections.length) * 100}%`;
  backButton.disabled = currentStep === 0;
  continueButton.hidden = currentStep === sections.length - 1;
  submitButton.hidden = currentStep !== sections.length - 1;
}

function renderPaymentInstructions() {
  const selectedMethod = paymentMethods.find(method => method.checked);

  bankInstructions.hidden = !selectedMethod || selectedMethod.value !== "bank";
  tngInstructions.hidden = !selectedMethod || selectedMethod.value !== "tng";
  paymentProof.value = "";
  paymentUploadStatus.textContent = "";
}

function renderWorkshopCapacity(field) {
  const select = field.querySelector("select");
  const capacity = select.selectedOptions[0].dataset.capacity;
  const display = field.querySelector(".workshop-capacity");

  display.hidden = capacity === undefined;
  field.querySelector('[aria-live="polite"]').textContent = capacity === undefined ? "" : `Workshop capacity: ${capacity}% filled (demo)`;
  field.querySelector(".capacity-track span").style.width = capacity === undefined ? "0%" : `${capacity}%`;
}

function validateCurrentStep() {
  const controls = sections[currentStep].querySelectorAll("input, select, textarea");
  const invalidControl = Array.from(controls).find(control => !control.checkValidity());

  if (invalidControl) {
    invalidControl.reportValidity();
    return false;
  }

  return true;
}

function goToStep(step) {
  currentStep = step;
  renderStep();
  sections[currentStep].querySelector("input, select, textarea").focus();
}

function advanceStep() {
  if (!validateCurrentStep()) return false;
  goToStep(currentStep + 1);
  return true;
}

renderStep();
renderPaymentInstructions();
workshopFields.forEach(field => {
  renderWorkshopCapacity(field);
  field.querySelector("select").addEventListener("change", () => renderWorkshopCapacity(field));
});

continueButton.addEventListener("click", advanceStep);
backButton.addEventListener("click", () => goToStep(currentStep - 1));
paymentMethods.forEach(method => method.addEventListener("change", renderPaymentInstructions));
paymentProof.addEventListener("change", () => {
  const file = paymentProof.files[0];
  paymentUploadStatus.textContent = file
    ? `${file.name} selected for the local preview. The file was not uploaded.`
    : "";
});

form.addEventListener("submit", event => {
  event.preventDefault();

  if (currentStep < sections.length - 1) {
    advanceStep();
    return;
  }
  if (!validateCurrentStep()) return;

  thankYouName.textContent = document.getElementById("full-name").value.trim().split(/\s+/)[0] || "friend";
  form.hidden = true;
  thankYouCard.hidden = false;
  thankYouCard.focus();
});

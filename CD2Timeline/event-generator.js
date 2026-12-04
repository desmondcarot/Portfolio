const form = document.getElementById("event-form");
const startTime = document.getElementById("start-time");
const endTime = document.getElementById("end-time");
const output = document.getElementById("json-output");
const copyButton = document.getElementById("copy-button");
const copyStatus = document.getElementById("copy-status");
const formError = document.getElementById("form-error");

function validateTimes() {
  startTime.setCustomValidity("");
  endTime.setCustomValidity("");

  if (startTime.value && (startTime.value < "13:00" || startTime.value > "21:00")) {
    startTime.setCustomValidity("Choose a start time between 1:00 PM and 9:00 PM.");
  }
  if (endTime.value && (endTime.value < "13:00" || endTime.value > "21:00")) {
    endTime.setCustomValidity("Choose an end time between 1:00 PM and 9:00 PM.");
  } else if (startTime.value && endTime.value && endTime.value <= startTime.value) {
    endTime.setCustomValidity("Choose an end time later than the start time.");
  }
}

startTime.addEventListener("input", validateTimes);
endTime.addEventListener("input", validateTimes);

form.addEventListener("invalid", event => {
  formError.textContent = event.target.validationMessage;
  formError.hidden = false;
}, true);

function clearGeneratedOutput() {
  formError.hidden = true;
  copyStatus.textContent = "";
  output.textContent = "Your event object will appear here.";
  copyButton.disabled = true;
}

form.addEventListener("input", clearGeneratedOutput);
form.addEventListener("change", clearGeneratedOutput);

form.addEventListener("submit", event => {
  event.preventDefault();
  validateTimes();
  formError.hidden = true;
  copyStatus.textContent = "";

  if (!form.reportValidity()) {
    formError.textContent = "Check the highlighted fields. Events must start and end between 1:00 PM and 9:00 PM, and the end must be later than the start.";
    formError.hidden = false;
    return;
  }

  const values = new FormData(form);
  const lane = values.get("lane");
  const eventData = {
    start_time: values.get("start_time"),
    end_time: values.get("end_time"),
    ...(lane === "" ? {} : { lane: Number(lane) }),
    title: values.get("title").trim(),
    description: values.get("description").trim(),
    pic: (values.get("pic") || "").split(",").map(name => name.trim()).filter(Boolean),
    photos: values.getAll("photos")
  };

  output.textContent = JSON.stringify(eventData, null, 2);
  copyButton.disabled = false;
});

copyButton.addEventListener("click", async () => {
  const json = output.textContent;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(json);
    } else {
      output.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(output);
      selection.removeAllRanges();
      selection.addRange(range);
      const copied = document.execCommand("copy");
      selection.removeAllRanges();
      if (!copied) {
        copyStatus.textContent = "Copy isn’t available here. Select the JSON above and copy it.";
        return;
      }
    }
    copyStatus.textContent = "JSON copied to clipboard.";
  } catch {
    copyStatus.textContent = "Could not access the clipboard. Select the JSON above and copy it.";
  }
});

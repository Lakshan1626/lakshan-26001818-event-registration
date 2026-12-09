const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");
const remuneration = document.querySelector("#remuneration");
const transport = document.querySelector("#transport");
const remunerationFields = document.querySelector("#remuneration-fields");
const transportFields = document.querySelector("#transport-fields");

function syncConditionalFields() {
  remunerationFields.hidden = remuneration.value !== "yes";
  transportFields.hidden = transport.value !== "yes";
}

remuneration.addEventListener("change", syncConditionalFields);
transport.addEventListener("change", syncConditionalFields);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const eventTitle = document.querySelector("#event-title").value.trim();
  message.textContent = `“${eventTitle}” is ready for review. This demo has not sent or stored your details.`;
  form.reset();
  syncConditionalFields();
  message.focus({ preventScroll: true });
});

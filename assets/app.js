const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = document.querySelector("#full-name").value.trim();
  message.textContent = `Thanks, ${name}! Your demo RSVP is ready. This page has not sent or stored your details.`;
  form.reset();
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#eventEnquiryForm");
  if (!form) return;

  const ideaYes = document.querySelector("#ideaYes");
  const ideaNo = document.querySelector("#ideaNo");
  const ideaBox = document.querySelector("#ideaMessage");
  const ideaText = document.querySelector("#eventIdea");
  const selectedService = new URLSearchParams(window.location.search).get("service");
  const eventType = form.querySelector("#eventType");
  if (selectedService && eventType && !eventType.value) {
    eventType.value = selectedService;
  }

  const updateIdea = () => {
    if (!ideaBox) return;
    ideaBox.classList.toggle("show", ideaYes?.checked || ideaNo?.checked);
    const yesMessage = document.querySelector("#ideaYesMessage");
    const noMessage = document.querySelector("#ideaNoMessage");
    yesMessage.style.display = ideaYes?.checked ? "block" : "none";
    noMessage.style.display = ideaNo?.checked ? "block" : "none";
  };
  ideaYes?.addEventListener("change", updateIdea);
  ideaNo?.addEventListener("change", updateIdea);

  form.addEventListener("submit", event => {
    event.preventDefault();
    clearErrors(form);
    if (!validateForm(form)) return;

    const data = new FormData(form);
    const services = data.getAll("requiredServices").join(", ") || "Not specified";
    const message = [
      "Hello INFINITY EVENTS,",
      "",
      "I would like to enquire about an event.",
      `Full Name: ${data.get("fullName")}`,
      `Mobile Number: ${data.get("mobile")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Event Category: ${data.get("eventCategory")}`,
      `Event Type: ${data.get("eventType")}`,
      `Preferred Date: ${data.get("eventDate")}`,
      `Event Location: ${data.get("eventLocation")}`,
      `Expected Guests: ${data.get("guests")}`,
      `Approximate Budget: ${data.get("budget")}`,
      `Preferred Theme: ${data.get("theme") || "Open to suggestions"}`,
      `Required Services: ${services}`,
      `Already Have an Idea: ${data.get("hasIdea")}`,
      `Event Idea: ${data.get("eventIdea") || "Not provided"}`,
      `Additional Requirements: ${data.get("additionalRequirements") || "None"}`
    ].join("\n");

    const success = document.querySelector("#formSuccess");
    if (success) success.classList.add("show");
    const url = "https://wa.me/919363743764?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener");
  });

  if (ideaText) updateIdea();
});

function clearErrors(form) {
  form.querySelectorAll(".error").forEach(el => el.textContent = "");
  form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
}

function setError(field, message) {
  const group = field?.closest(".form-group");
  const error = group?.querySelector(".error");
  if (error) error.textContent = message;
  field?.setAttribute("aria-invalid", "true");
}

function validateForm(form) {
  let valid = true;
  const required = form.querySelectorAll("[required]");
  required.forEach(field => {
    if (field.type === "radio") {
      const name = field.name;
      if (name && !form.querySelector(`input[name="${name}"]:checked`)) {
        const group = field.closest(".form-group");
        const error = group?.querySelector(".error");
        if (error) error.textContent = "Please select an option.";
        valid = false;
      }
    } else if (!field.value.trim()) {
      setError(field, "This field is required.");
      valid = false;
    }
  });

  const mobile = form.querySelector("#mobile");
  if (mobile?.value && !/^(?:\+91[- ]?)?[6-9]\d{9}$/.test(mobile.value.replace(/\s/g, ""))) {
    setError(mobile, "Enter a valid 10-digit Indian mobile number.");
    valid = false;
  }
  const email = form.querySelector("#email");
  if (email?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    setError(email, "Enter a valid email address.");
    valid = false;
  }
  const date = form.querySelector("#eventDate");
  if (date?.value) {
    const chosen = new Date(date.value + "T23:59:59");
    const today = new Date();
    today.setHours(0,0,0,0);
    if (chosen < today) {
      setError(date, "Please select today or a future date.");
      valid = false;
    }
  }
  if (!valid) form.querySelector("[aria-invalid='true']")?.focus();
  return valid;
}

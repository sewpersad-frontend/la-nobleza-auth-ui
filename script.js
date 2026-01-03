document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const password = document.querySelector("#password");
  const toggle = document.querySelector(".toggle-password");
  const strengthBars = document.querySelectorAll(".strength span");

  if (!form) return;

  toggle.addEventListener("click", () => {
    const isHidden = password.type === "password";
    password.type = isHidden ? "text" : "password";
    toggle.textContent = isHidden ? "🙈" : "👁️";
  });

  password.addEventListener("input", () => {
    const value = password.value;
    let strength = 0;

    if (value.length >= 6) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/\d/.test(value)) strength++;

    strengthBars.forEach((bar, index) => {
      bar.classList.toggle("active", index < strength);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll("input[required]").forEach((input) => {
      input.classList.remove("error");
      if (!input.value.trim()) {
        input.classList.add("error");
        valid = false;
      }
    });

    if (!valid) {
      showMessage("Vul alle velden correct in.");
      return;
    }

    showMessage("Account succesvol aangemaakt!", true);
    form.reset();
    strengthBars.forEach((bar) => bar.classList.remove("active"));
  });
});

function showMessage(text, success = false) {
  let msg = document.querySelector(".form-message");

  if (!msg) {
    msg = document.createElement("div");
    msg.className = "form-message";
    document.querySelector(".login-card").appendChild(msg);
  }

  msg.textContent = text;
  msg.classList.toggle("success", success);
}

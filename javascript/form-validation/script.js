const form = document.querySelector("form");

const fields = [
  {
    input: document.getElementById("email"),
    validate: (input) => {
      if (input.validity.valueMissing) return "Please enter an email address";
      if (input.validity.typeMismatch) return "Entered value needs to be an email address";
      return "";
    },
  },
  {
    input: document.getElementById("postal_code"),
    validate: (input) =>
      /^\d{5}$/.test(input.value)
        ? ""
        : "Greek postal codes must have exactly 5 digits: e.g. 19500",
  },
];

function refresh({ input, validate }) {
  const errorBox = input.nextElementSibling;

  input.setCustomValidity("");
  const message = validate(input);
  input.setCustomValidity(message);

  errorBox.textContent = message;
  errorBox.className = message ? "error active" : "error";

  return input.validity.valid;
}

for (const field of fields) {
  field.input.addEventListener("input", () => refresh(field));
}

form.addEventListener("submit", (event) => {
  // True only if refresh returns true for every field
  const allValid = fields.map(refresh).every(Boolean);
  if (!allValid) event.preventDefault();
});

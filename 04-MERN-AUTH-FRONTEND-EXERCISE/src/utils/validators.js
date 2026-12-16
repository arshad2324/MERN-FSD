export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function validateRegister(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email address.";

  const password = form.password || "";
  if (!password) errors.password = "Password is required.";
  else if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    errors.password = "Use at least 8 characters with uppercase, lowercase, and a special character.";
  }

  const age = Number(form.age);
  if (!form.age.trim()) errors.age = "Age is required.";
  else if (!Number.isInteger(age) || age < 18) errors.age = "Age must be a whole number of at least 18.";
  return errors;
}
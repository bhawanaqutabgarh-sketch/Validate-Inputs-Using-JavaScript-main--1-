// Select form and elements
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("successMessage");

// Utility function to show error
function showError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error-message");
  error.textContent = message;
}

// Utility function to clear error
function clearError(input) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error-message");
  error.textContent = "";
}

// Email validation using regex
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Form submit event
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form submission

  let isValid = true;
  successMessage.textContent = ""; // Clear previous success message

  // Validate Name
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // Validate Email
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Validate Message
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message is required");
    isValid = false;
  } else if (messageInput.value.trim().length < 10) {
    showError(messageInput, "Message must be at least 10 characters");
    isValid = false;
  } else {
    clearError(messageInput);
  }

  // If all valid
  if (isValid) {
    successMessage.textContent = "✅ Your message has been sent successfully!";
    form.reset(); // Clear form fields
  }
});

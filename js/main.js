const passwordInput = document.querySelector("#password-input");
const showPasswordBtn = document.querySelector(".show-password-btn");
const checkBtn = document.querySelector("#check-btn");

const strengthStatus = document.querySelector(".strength-status");
const strengthDescription = document.querySelector(".strength-description");
const strengthFill = document.querySelector(".strength-fill");
const strengthIndicator = document.querySelector(".strength-indicator");
const strengthLabels = document.querySelectorAll(".strength-labels span");

const generatedPassword = document.querySelector("#generated-password");
const generateBtn = document.querySelector("#generate-btn");
const copyBtn = document.querySelector("#copy-btn");

const requirementBoxes = document.querySelectorAll(".requirement-box");
// loading section
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");

  // Hide loader after 2.5 seconds
  setTimeout(() => {
    loader.classList.add("hide");
  }, 2500);
});

// Alternative: Hide when everything is loaded
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 500);
});
// Common passwords
const commonPasswords = [
  "password",
  "123456",
  "12345678",
  "123456789",
  "1234567890",
  "qwerty",
  "qwerty123",
  "password123",
  "1234567",
  "123123",
  "111111",
  "12345678910",
  "000000",
  "iloveyou",
  "admin",
  "admin123",
  "letmein",
  "welcome",
  "monkey",
  "dragon",
  "football",
  "baseball",
  "master",
  "login",
  "abc123",
  "1q2w3e4r",
  "qwertyuiop",
  "asdfghjkl",
  "passw0rd",
  "password1",
  "password12",
  "secret",
  "superman",
  "princess",
  "sunshine",
  "whatever",
  "trustno1",
  "welcome123",
  "hello123",
  "computer",
];
// ---------------
document.addEventListener('DOMContentLoaded', () => {
  checkBtn.click()

})
// Show / Hide Password
showPasswordBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";

    showPasswordBtn.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
  } else {
    passwordInput.type = "password";

    showPasswordBtn.innerHTML = '<i class="fa-regular fa-eye"></i>';
  }
});

// Check Button
checkBtn.addEventListener("click", () => {
  checkPassword(passwordInput.value);
passwordInput.click();
});

// Enter Key
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkPassword(passwordInput.value);
      passwordInput.click();
  }
});

// Check while typing
passwordInput.addEventListener("click", () => {
  checkPassword(passwordInput.value);
  passwordInput.value = passwordInput.value.trim()
});

// Check Password
function checkPassword(password) {
  const lowerPassword = password.toLowerCase();

  const requirements = [
    password.length >= 8,
    /[0-9]/.test(password),
    /[A-Z]/.test(password),
    /[!@#$%^&*(),.?":{}|<>]/.test(password),
    /[a-z]/.test(password),
    password.length > 0 && !commonPasswords.includes(lowerPassword),
  ];

  requirementBoxes.forEach((box, index) => {
    const icon = box.querySelector(".requirement-icon");
    const check = box.querySelector(".requirement-check");

    box.classList.toggle("active", requirements[index]);

    if (requirements[index]) {
      icon.innerHTML = '<i class="fa-solid fa-check"></i>';

      check.className = "fa-solid fa-check requirement-check";

      icon.classList.remove("error");
      check.classList.remove("error");
    } else {
      icon.innerHTML = '<i class="fa-solid fa-xmark"></i>';

      check.className = "fa-solid fa-xmark requirement-check error";

      icon.classList.add("error");
    }
  });

  const score = requirements.filter(Boolean).length;

  updateStrength(score);
}

// Password Strength
function updateStrength(score) {
  strengthLabels.forEach((label) => {
    label.classList.remove("active");
  });

  if (score === 0) {
    strengthStatus.innerHTML = 'No Password <i class="fa-solid fa-lock"></i>';

    strengthStatus.style.color = "#9ca3af";

    strengthDescription.textContent = "Enter a password to check its strength.";

    strengthFill.style.width = "0%";
    strengthIndicator.style.left = "1.8%";

    return;
  }
// m
  if (score <= 2) {
    strengthStatus.innerHTML =
      'Weak <i class="fa-solid fa-triangle-exclamation"></i>';

    strengthStatus.style.color = "#f87171";

    strengthDescription.textContent = "Your password needs some improvements.";

    strengthFill.style.width = "32.5%";
    strengthIndicator.style.left = "32.5%";

    strengthLabels[0].classList.add("active");
  } else if (score <= 4) {
    strengthStatus.innerHTML = 'Medium <i class="fa-solid fa-shield"></i>';

    strengthStatus.style.color = "#fb923c";

    strengthDescription.textContent = "Your password is getting stronger.";

    strengthFill.style.width = "63.5%";
    strengthIndicator.style.left = "63.5%";

    strengthLabels[1].classList.add("active");
  } else if (score === 5) {
    strengthStatus.innerHTML =
      'Strong <i class="fa-solid fa-shield-halved"></i>';

    strengthStatus.style.color = "#fbbf24";

    strengthDescription.textContent = "Good! Your password is strong.";

    strengthFill.style.width = "78%";
    strengthIndicator.style.left = "78%";

    strengthLabels[2].classList.add("active");
  } else {
    strengthStatus.innerHTML = 'Very Strong <i class="fa-solid fa-rocket"></i>';

    strengthStatus.style.color = "#34d399";

    strengthDescription.textContent = "Great! Your password is very strong.";

    strengthFill.style.width = "98%";
    strengthIndicator.style.left = "98%";

    strengthLabels[3].classList.add("active");
  }
}

// Generate Password :D
function createPassword() {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*";

  const allCharacters = uppercase + lowercase + numbers + symbols;

  let password = "";

  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  for (let i = 4; i < 16; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);

    password += allCharacters[randomIndex];
  }

  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}

// Generate Button
generateBtn.addEventListener("click", () => {
  generatedPassword.textContent = createPassword();
});

// Copy Password
copyBtn.addEventListener("click", async () => {
  const password = generatedPassword.textContent;

  try {
    await navigator.clipboard.writeText(password);

    copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';

    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
    }, 1500);
  } catch (error) {
    copyBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> Failed';

    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
    }, 1500);
  }
});

// ========== All HTML Elements ==========

const inputName = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const inputConfrimpass = document.getElementById("confirm-pass");
const signBtn = document.getElementById("submit-btn");
const error = document.querySelectorAll(".invalid");

// ========== Validation Patterns ==========

const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// ========== Validation Function ==========

function checkRegex(testit, field, ifpara, elsepara, defult, indx) {
  if (!testit.test(field.value.trim())) {
    if (field.value === "") {
      field.placeholder = ifpara;
      error[indx].innerHTML = ifpara;
      error[indx].classList.add("visible");
      field.classList.add("error");
      return false;
    } else {
      field.placeholder = elsepara;
      error[indx].innerHTML = elsepara;
      error[indx].classList.add("visible");
      field.classList.add("error");
      return false;
    }
  } else {
    field.classList.remove("error");
    field.placeholder = defult;
    error[indx].classList.remove("visible");
    return true;
  }
}

// ========== Main Click Handler ==========

signBtn.addEventListener("click", (e) => {
  e.preventDefault();

  // Detect form type by which inputs exist
  const isSignup = inputName !== null;
  const isLogin = inputEmail !== null && inputName === null;

  let isValid = true;

  try {
    // ========== SIGN UP ==========
    if (isSignup) {
      isValid =
        checkRegex(
          namePattern,
          inputName,
          "name is required",
          "invalid name",
          "Enter your full name",
          0,
        ) && isValid;

      isValid =
        checkRegex(
          emailPattern,
          inputEmail,
          "email is required",
          "invalid email",
          "Enter your email address",
          1,
        ) && isValid;

      isValid =
        checkRegex(
          passwordPattern,
          inputPassword,
          "password is required",
          "password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a special character.",
          "Create strong password",
          2,
        ) && isValid;

      if (inputConfrimpass.value !== inputPassword.value) {
        inputConfrimpass.placeholder = "your password doesn't match";
        error[3].innerHTML = "your password doesn't match";
        error[3].classList.add("visible");
        inputConfrimpass.classList.add("error");
        isValid = false;
      } else {
        error[3].classList.remove("visible");
        inputConfrimpass.classList.remove("error");
        inputConfrimpass.placeholder = "Confirm password";
      }

      if (!isValid) return;

      console.log("Sign Up Submitting...");

      // Save user data + login flag
      localStorage.setItem("email", inputEmail.value.trim());
      localStorage.setItem("password", inputPassword.value.trim());
      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        // ✅ REDIRECT LOGIC — signup ke baad admin pe bhejo
        const redirectUrl = sessionStorage.getItem("redirectAfterLogin");

        if (redirectUrl) {
          sessionStorage.removeItem("redirectAfterLogin");
          window.location.href = redirectUrl;
        } else {
          window.location.href = "./admin.html";
        }
      }, 3000);
    }

    // ========== LOGIN ==========
    else if (isLogin) {
      isValid =
        checkRegex(
          emailPattern,
          inputEmail,
          "email is required",
          "invalid email",
          "Enter your email",
          0,
        ) && isValid;

      isValid =
        checkRegex(
          passwordPattern,
          inputPassword,
          "password is required",
          "password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a special character.",
          "Enter your password",
          1,
        ) && isValid;

      if (!isValid) return;

      // Fresh read from localStorage
      const storedEmail = localStorage.getItem("email");
      const storedPassword = localStorage.getItem("password");

      if (
        inputPassword.value !== storedPassword ||
        inputEmail.value !== storedEmail
      ) {
        error[0].innerHTML = "Email or password is incorrect";
        error[0].classList.add("visible");
        error[1].innerHTML = "Email or password is incorrect";
        error[1].classList.add("visible");
        inputEmail.classList.add("error");
        inputPassword.classList.add("error");
        return;
      }

      error[0].classList.remove("visible");
      error[1].classList.remove("visible");
      inputEmail.classList.remove("error");
      inputPassword.classList.remove("error");

      console.log("Sign In Submitting...");

      // Set login flag
      localStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        // ✅ REDIRECT LOGIC — login ke baad wapas usi page pe bhejo jahan se aaya tha
        const redirectUrl = sessionStorage.getItem("redirectAfterLogin");

        if (redirectUrl) {
          sessionStorage.removeItem("redirectAfterLogin");
          window.location.href = redirectUrl;
        } else {
          window.location.href = "./admin.html";
        }
      }, 3000);
    }
  } catch (error) {
    console.log("Error:", error);
  }
});

console.log("sing1.js loaded successfully");

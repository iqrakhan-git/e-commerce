// auth-guard.js — Isko har protected page mein include karo

(function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("email");

  // Agar login nahi hai, toh login page pe bhej do
  if (!isLoggedIn || !userEmail) {
    // Wapas aane ke liye current page ka URL save karo
    sessionStorage.setItem("redirectAfterLogin", window.location.href);
    window.location.replace("./login.html");
  }
})();

(function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("email");

  // Agar already logged in hai, toh admin pe bhej do
  if (isLoggedIn && userEmail) {
    window.location.replace("./admin.html");
  }
})();

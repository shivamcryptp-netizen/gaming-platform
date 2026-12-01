
// Qubix Play - Frontend interactions

document.addEventListener("DOMContentLoaded", function () {

  // Mobile-friendly navigation feedback
  const currentPage = window.location.pathname;

  console.log("Qubix Play page loaded:", currentPage);

  // Show a welcome message on the homepage
  const welcomeButton = document.querySelector(".primary-btn");

  if (welcomeButton) {
    welcomeButton.addEventListener("click", function () {
      console.log("Opening games lobby");
    });
  }

});

/* ==========================================================================
   STEP 1: MOBILE NAVIGATION TOGGLE
   ========================================================================== */

// 1. Select the HTML elements we need to control
const navToggleButton = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".nav-link");

// 2. Helper function to open or close the mobile menu
function setMenuState(isOpen) {
  // Add or remove the "is-open" class on <nav>
  primaryNav.classList.toggle("is-open", isOpen);

  // Update aria-expanded so screen readers know if the menu is open or closed
  navToggleButton.setAttribute("aria-expanded", String(isOpen));
}

// 3. Guard check: only attach event listeners if both elements exist on the page
if (navToggleButton && primaryNav) {
  // When the user clicks the hamburger button, flip the current state
  navToggleButton.addEventListener("click", function () {
    const currentlyOpen = primaryNav.classList.contains("is-open");
    setMenuState(!currentlyOpen); 
  });
  // Browser resize: close mobile menu if viewport widens past 768px
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && primaryNav.classList.contains("is-open")) {
      setMenuState(false);
    }
  });

  // Close the mobile menu automatically when a navigation link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuState(false);
    });
  });

  // Close the mobile menu if the user presses the Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setMenuState(false);
      navToggleButton.focus();
    }
  });
}


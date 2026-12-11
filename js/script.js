
// Select the mobile menu button
const menuBtn = document.querySelector("#menu-btn");

// Select the mobile navigation menu
const mobileMenu = document.querySelector("#mobile-menu");

// Listen for clicks on the menu button
menuBtn.addEventListener("click", () => {

    // Show or hide the mobile menu
    mobileMenu.classList.toggle("hidden");

    // Update the accessibility state
    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", !isExpanded);

});

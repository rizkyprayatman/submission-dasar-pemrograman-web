document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const filterIcon = document.getElementById("filtenIcon");
    const filters = document.querySelector(".filters");

    filterIcon.addEventListener("click", function () {
        filters.classList.toggle("show");
    });
});
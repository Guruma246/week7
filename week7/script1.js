// Light/Dark Mode
const modeToggle = document.getElementById("modeToggle");
modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    modeToggle.textContent = document.body.classList.contains("dark-mode")
        ? "Switch to Light Mode"
        : "Switch to Dark Mode";
});

// Counter
let count = 0;
const countDisplay = document.getElementById("countDisplay");
document.getElementById("incrementBtn").addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});
document.getElementById("resetBtn").addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
});

// FAQ
document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.nextElementSibling;
        answer.classList.toggle("hidden");
    });
});

// Dropdown Menu
const dropdownBtn = document.getElementById("dropdownBtn");
const dropdownList = document.getElementById("dropdownList");
dropdownBtn.addEventListener("click", () => {
    dropdownList.classList.toggle("hidden");
});

// Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        tabContents.forEach(content => content.classList.add("hidden"));
        document.getElementById(btn.dataset.tab).classList.remove("hidden");
    });
});

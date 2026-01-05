
const tabs = document.querySelectorAll(".tab-btn");
const categories = document.querySelectorAll(".tree-category");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    categories.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.category).classList.add("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("plantForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! 🌱 Your tree planting request has been submitted.");
    form.reset();
  });
});



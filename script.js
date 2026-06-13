function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}

// Close menu when clicking a link
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("active");
  });
});
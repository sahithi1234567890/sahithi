// Scroll active link highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Typing Effect
const typingText = "I'm currently pursuing MCA at Mother Theresha College.";
let index = 0;

function typeEffect() {
  const textElement = document.querySelector(".typing-text");
  if (index < typingText.length) {
    textElement.textContent += typingText.charAt(index);
    index++;
    setTimeout(typeEffect, 50);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".typing-text").textContent = "";
  typeEffect();
});

// Scroll to Top Button
const scrollBtn = document.createElement("button");
scrollBtn.id = "scrollToTop";
scrollBtn.textContent = "↑";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

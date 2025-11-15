console.log("College website loaded successfully!");

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thanks for contacting us! We’ll reply soon.");
      form.reset();
    });
  }
});

function toggleMenu() {
  const navList = document.querySelector("nav ul");
  navList.classList.toggle("show");
}


// ===============
// LIGHTBOX EFFECT
// ===============
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery-grid img");
  const lightbox = document.createElement("div");
  lightbox.classList.add("lightbox");
  const img = document.createElement("img");
  lightbox.appendChild(img);
  document.body.appendChild(lightbox);

  images.forEach(image => {
    image.addEventListener("click", () => {
      img.src = image.src;
      lightbox.classList.add("show");
    });
  });

  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("show");
  });
});

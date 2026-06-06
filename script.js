document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const form = document.querySelector("#contact-form");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("nav-open");
    });
  }

  document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        target.scrollIntoView({
          behavior: "smooth"
        });
      }

      if (menuToggle && nav.classList.contains("nav-open")) {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("nav-open");
      }
    });
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      clearErrors();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      let valid = true;

      if (name && name.value.trim() === "") {
        showError(name, "Please enter your name.");
        valid = false;
      }

      if (email && email.value.trim() === "") {
        showError(email, "Please enter your email.");
        valid = false;
      } else if (email && !validateEmail(email.value)) {
        showError(email, "Please enter a valid email.");
        valid = false;
      }

      if (message && message.value.trim() === "") {
        showError(message, "Please enter a message.");
        valid = false;
      }

      if (valid) {
        alert("Thank you! Your message has been received.");
        form.reset();
      }
    });
  }

  ["name", "email", "message"].forEach((id) => {
    const field = document.getElementById(id);

    if (field) {
      field.addEventListener("input", () => {
        removeError(field);
      });
    }
  });

  const lightbox = createLightbox();
  const projectImages = document.querySelectorAll("#projects img");

  projectImages.forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(lightbox, img.src, img.alt || "Project image");
    });
  });
});

function filterProjects(category) {
  const projects = document.querySelectorAll("#projects article");

  projects.forEach((project) => {
    if (
      category === "all" ||
      project.dataset.category === category
    ) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}

function createLightbox() {
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = "lightbox";

  lightbox.innerHTML =
    '<div class="lightbox-content">' +
    '<button id="close-lightbox" class="lightbox-close" aria-label="Close lightbox">×</button>' +
    '<img id="lightbox-image" src="" alt="Project image">' +
    "</div>";

  document.body.appendChild(lightbox);

  lightbox.addEventListener("click", (event) => {
    if (
      event.target.id === "lightbox" ||
      event.target.id === "close-lightbox"
    ) {
      lightbox.classList.remove("visible");
    }
  });

  return lightbox;
}

function openLightbox(lightbox, src, alt) {
  const image = lightbox.querySelector("#lightbox-image");

  if (image) {
    image.src = src;
    image.alt = alt;
  }

  lightbox.classList.add("visible");
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showError(element, text) {
  if (!element.parentElement) return;

  removeError(element);

  const error = document.createElement("small");
  error.className = "error-message";
  error.textContent = text;

  element.parentElement.appendChild(error);
  element.style.border = "2px solid red";
}

function removeError(element) {
  if (!element.parentElement) return;

  const error = element.parentElement.querySelector(".error-message");

  if (error) {
    error.remove();
  }

  element.style.border = "";
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach((error) => {
    error.remove();
  });

  document.querySelectorAll("input, textarea").forEach((field) => {
    field.style.border = "";
  });
}

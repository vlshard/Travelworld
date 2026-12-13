// MOBIILIVALIKKO

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Sulje valikko" : "Avaa valikko"
    );

  });

}


// TUMMA JA VAALEA TEEMA

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

  // Säilytetään valittu teema sivua vaihdettaessa
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

  });

}


// KUVAKARUSELLI

const images = [
  "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000",
  "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000"
];

const captions = [
  "Kaunis Italian rannikko",
  "Romanttinen Pariisi",
  "Upea Kreikan saari"
];

let currentSlide = 0;

const slideImage = document.getElementById("slideImage");
const slideCaption = document.getElementById("slideCaption");

function showSlide(index) {

  if (slideImage && slideCaption) {

    slideImage.src = images[index];
    slideImage.alt = captions[index];
    slideCaption.textContent = captions[index];

  }

}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

if (nextBtn && prevBtn && slideImage) {

  nextBtn.addEventListener("click", function() {

    currentSlide = (currentSlide + 1) % images.length;
    showSlide(currentSlide);

  });

  prevBtn.addEventListener("click", function() {

    currentSlide = (currentSlide - 1 + images.length) % images.length;
    showSlide(currentSlide);

  });

}


// KUVAGALLERIA JA LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

if (galleryImages.length > 0 && lightbox && lightboxImage) {

  let currentImage = 0;
  let previousFocus = null;

  const closeLightbox = document.getElementById("closeLightbox");
  const nextImage = document.getElementById("nextImage");
  const previousImage = document.getElementById("previousImage");

  function showGalleryImage(index) {

    currentImage = index;

    lightboxImage.src = galleryImages[currentImage].src;
    lightboxImage.alt = galleryImages[currentImage].alt;

    lightbox.classList.add("open");

  }

  function openGalleryImage(index) {

    previousFocus = document.activeElement;

    showGalleryImage(index);

    closeLightbox.focus();

  }

  function closeGallery() {

    lightbox.classList.remove("open");

    if (previousFocus) {
      previousFocus.focus();
    }

  }

  galleryImages.forEach(function(image, index) {

    image.addEventListener("click", function() {

      openGalleryImage(index);

    });

    image.addEventListener("keydown", function(event) {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGalleryImage(index);
      }

    });

  });

  closeLightbox.addEventListener("click", closeGallery);

  nextImage.addEventListener("click", function() {

    currentImage = (currentImage + 1) % galleryImages.length;
    showGalleryImage(currentImage);

  });

  previousImage.addEventListener("click", function() {

    currentImage = (currentImage - 1 + galleryImages.length) % galleryImages.length;
    showGalleryImage(currentImage);

  });

  // Suljetaan lightbox Escape-näppäimellä
  document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("open")) {
      return;
    }

    if (event.key === "Escape") {
      closeGallery();
    }

    if (event.key === "ArrowRight") {
      nextImage.click();
    }

    if (event.key === "ArrowLeft") {
      previousImage.click();
    }

    // Pidetään näppäimistön kohdistus lightboxissa
    if (event.key === "Tab") {

      const buttons = [
        closeLightbox,
        previousImage,
        nextImage
      ];

      const currentIndex = buttons.indexOf(document.activeElement);

      if (event.shiftKey && currentIndex <= 0) {
        event.preventDefault();
        buttons[buttons.length - 1].focus();
      } else if (!event.shiftKey && currentIndex === buttons.length - 1) {
        event.preventDefault();
        buttons[0].focus();
      }

    }

  });

}


// MATKAILUPELI

const startBtn = document.getElementById("startBtn");
const targetBtn = document.getElementById("targetBtn");

if (startBtn && targetBtn) {

  let score = 0;
  let time = 20;
  let gameInterval;
  let gameRunning = false;

  const scoreText = document.getElementById("score");
  const timeText = document.getElementById("time");
  const gameMessage = document.getElementById("gameMessage");

  targetBtn.disabled = true;

  startBtn.addEventListener("click", function() {

    clearInterval(gameInterval);

    score = 0;
    time = 20;
    gameRunning = true;

    scoreText.textContent = score;
    timeText.textContent = time;
    gameMessage.textContent = "";

    targetBtn.disabled = false;

    targetBtn.style.left = "50%";
    targetBtn.style.top = "50%";

    startBtn.disabled = true;

    gameInterval = setInterval(function() {

      time--;
      timeText.textContent = time;

      if (time <= 0) {

        clearInterval(gameInterval);

        gameRunning = false;
        targetBtn.disabled = true;
        startBtn.disabled = false;

        gameMessage.textContent =
          "Peli päättyi! Sait " + score + " pistettä.";

      }

    }, 1000);

  });

  targetBtn.addEventListener("click", function() {

    if (gameRunning) {

      score++;
      scoreText.textContent = score;

      // Siirretään maapallo satunnaiseen paikkaan
      const x = Math.random() * 70 + 15;
      const y = Math.random() * 70 + 15;

      targetBtn.style.left = x + "%";
      targetBtn.style.top = y + "%";

    }

  });

}
import { getImagesByMovieCode } from "../services/imageService.js";

let slideshowImages = [];
let currentIndex = 0;
let imageModalEventsBound = false;
let zoomLevel = 1;

export function renderImageModal() {
  return `
    <div id="imageModal" class="modal">
      <div class="modal-background" id="modalBg"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title has-text-centered" id="modalImgTitle"></p>
          <button class="delete" aria-label="close" id="closeImgModalBtn" type="button"></button>
        </header>
        <section class="modal-card-body has-text-centered">
          <img id="slideshowImage" class="zoomable-image" draggable="false" src="" alt="" />
          <div class="buttons is-centered mt-3">
            <button class="button is-small is-primary" id="prevImageBtn" type="button">←</button>
            <button class="button is-small is-primary" id="nextImageBtn" type="button">→</button>
          </div>
        </section>
      </div>
    </div>
  `;
}

export function bindImageModalEvents() {
  if (imageModalEventsBound) return;
  imageModalEventsBound = true;

  document.addEventListener("click", (event) => {
    const openBtn = event.target.closest(".open-image-btn");
    if (openBtn) {
      showImages(openBtn.dataset.moviecode, openBtn.dataset.movietitle);
      return;
    }
    if (event.target.closest("#closeImgModalBtn") || event.target.closest("#modalBg")) {
      closeImgModal();
      return;
    }
    if (event.target.closest("#prevImageBtn")) {
      prevImage();
      return;
    }
    if (event.target.closest("#nextImageBtn")) {
      nextImage();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeImgModal();
  });

  document.addEventListener(
    "wheel",
    (event) => {
      const imageEl = event.target.closest("#slideshowImage");
      if (!imageEl) return;
      event.preventDefault();
      zoomLevel += event.deltaY < 0 ? 0.15 : -0.15;
      zoomLevel = Math.min(Math.max(zoomLevel, 1), 3);
      imageEl.style.transform = `scale(${zoomLevel})`;
    },
    { passive: false },
  );
}

function showImages(movieCode, movieTitle) {
  slideshowImages = getImagesByMovieCode(movieCode);
  if (!slideshowImages.length) return;
  currentIndex = 0;
  zoomLevel = 1;

  const imageEl = document.getElementById("slideshowImage");
  const titleEl = document.getElementById("modalImgTitle");
  const modalEl = document.getElementById("imageModal");

  if (!imageEl || !titleEl || !modalEl) return;
  imageEl.src = slideshowImages[currentIndex];
  imageEl.style.transform = "scale(1)";
  titleEl.textContent = movieTitle;
  modalEl.classList.add("is-active");
}

function nextImage() {
  if (!slideshowImages.length) return;
  currentIndex = (currentIndex + 1) % slideshowImages.length;
  updateSlide();
}

function prevImage() {
  if (!slideshowImages.length) return;
  currentIndex = (currentIndex - 1 + slideshowImages.length) % slideshowImages.length;
  updateSlide();
}

function updateSlide() {
  const imageEl = document.getElementById("slideshowImage");
  if (!imageEl) return;
  zoomLevel = 1;
  imageEl.style.transform = "scale(1)";
  imageEl.src = slideshowImages[currentIndex];
}

function closeImgModal() {
  document.getElementById("imageModal")?.classList.remove("is-active");
}

// ===== CONFIG =====
const totalSlides = 10;
let currentSlide = 0;
let thumbOffset = 0;
let autoSlideInterval;

const thumbWidth = 140;
const thumbGap = 12;
const thumbTotalWidth = thumbWidth + thumbGap;
const visibleThumbs = 2; // Kitne thumbnails ek baar mein dikhein
const maxThumbOffset = (totalSlides - visibleThumbs) * thumbTotalWidth;

const imageUrls = [
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1555041469-a586c61ea11b?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1503602642458-232111445657?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=300&h=400&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=400&fit=crop",
];

// ===== DOM ELEMENTS =====
const track = document.getElementById("slidesTrack");
const thumbsTrack = document.getElementById("thumbsTrack");
const dotsContainer = document.getElementById("dotsContainer");

// ===== GENERATE THUMBNAILS & DOTS =====
function generateControls() {
  // Generate thumbnails
  for (let i = 0; i < totalSlides; i++) {
    const thumb = document.createElement("div");
    thumb.className = `thumb ${i === 0 ? "active" : ""}`;
    thumb.setAttribute("data-index", i);
    thumb.onclick = () => goToSlide(i);
    thumb.innerHTML = `<img src="${imageUrls[i]}" alt="Thumb ${i + 1}">`;
    thumbsTrack.appendChild(thumb);
  }

  // Generate dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.className = `dot ${i === 0 ? "active" : ""}`;
    dot.setAttribute("data-index", i);
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
}

// ===== UPDATE MAIN SLIDER =====
function updateMainSlider() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// ===== UPDATE THUMBNAILS SLIDER (Chota slider move) =====
function updateThumbsSlider() {
  // Calculate which thumb should be visible
  let targetOffset = (currentSlide - 1) * thumbTotalWidth;

  // Clamp offset
  if (targetOffset < 0) targetOffset = 0;
  if (targetOffset > maxThumbOffset) targetOffset = maxThumbOffset;

  thumbOffset = targetOffset;
  thumbsTrack.style.transform = `translateX(-${thumbOffset}px)`;

  // Update active thumbnail
  const thumbs = document.querySelectorAll(".thumb");
  thumbs.forEach((t, i) => {
    t.classList.toggle("active", i === currentSlide);
  });
}

// ===== UPDATE DOTS =====
function updateDots() {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((d, i) => {
    d.classList.toggle("active", i === currentSlide);
  });
}

// ===== UPDATE ALL =====
function updateAll() {
  updateMainSlider();
  updateThumbsSlider();
  updateDots();
}

// ===== NAVIGATION =====
function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateAll();
  resetAutoSlide();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateAll();
  resetAutoSlide();
}

function goToSlide(index) {
  currentSlide = index;
  updateAll();
  resetAutoSlide();
}

// ===== THUMBNAIL SLIDER NAVIGATION =====
function nextThumb() {
  if (thumbOffset < maxThumbOffset) {
    thumbOffset += thumbTotalWidth;
    if (thumbOffset > maxThumbOffset) thumbOffset = maxThumbOffset;
    thumbsTrack.style.transform = `translateX(-${thumbOffset}px)`;
  }
}

function prevThumb() {
  if (thumbOffset > 0) {
    thumbOffset -= thumbTotalWidth;
    if (thumbOffset < 0) thumbOffset = 0;
    thumbsTrack.style.transform = `translateX(-${thumbOffset}px)`;
  }
}

// ===== AUTO SLIDE =====
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

// ===== KEYBOARD =====
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  else if (e.key === "ArrowLeft") prevSlide();
});

// ===== TOUCH SWIPE =====
let touchStartX = 0;
const sliderMain = document.querySelector(".slider-main");

sliderMain.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

sliderMain.addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? nextSlide() : prevSlide();
  }
});

// ===== INIT =====
generateControls();
updateAll();
startAutoSlide();

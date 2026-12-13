
/* FOR SIDDHI — site interactions */

const music = document.getElementById("backgroundMusic");
const currentSong = document.getElementById("currentSong");
const songArtist = document.getElementById("songArtist");
const songCounter = document.getElementById("songCounter");
const playButton = document.getElementById("mainPlayButton");
const playIcon = document.getElementById("playIcon");
const vinylRecord = document.getElementById("vinylRecord");
const prevButton = document.getElementById("prevSong");
const nextButton = document.getElementById("nextSong");
const songDots = document.getElementById("songDots");

// Keep these filenames in the same folder as index.html.
const songs = [
  { title: "Our Song", artist: "A song for you ♡", file: "./song1.mp3" },
  { title: "Our Memories", artist: "For the beautiful memories ♡", file: "./song2.mp3" },
  { title: "A Song For Siddhi", artist: "Because you're special ♡", file: "./song3.mp3" },
  { title: "Forever", artist: "One more song for you ♡", file: "./song4.mp3" }
];

let currentSongIndex = 0;
let heartTimer = null;

function updatePlayerState(isPlaying) {
  if (playIcon) playIcon.textContent = isPlaying ? "Ⅱ" : "▶";
  if (playButton) playButton.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  if (vinylRecord) vinylRecord.classList.toggle("playing", isPlaying);
}

function updateSongDots() {
  if (!songDots) return;

  songDots.querySelectorAll(".song-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSongIndex);
    dot.setAttribute("aria-pressed", String(index === currentSongIndex));
  });
}

function loadSong(index) {
  if (!music || !songs.length) return;

  currentSongIndex = (index + songs.length) % songs.length;
  const song = songs[currentSongIndex];

  music.src = song.file;

  if (currentSong) currentSong.textContent = song.title;
  if (songArtist) songArtist.textContent = song.artist;

  if (songCounter) {
    songCounter.textContent =
      `${String(currentSongIndex + 1).padStart(2, "0")} / ${String(songs.length).padStart(2, "0")}`;
  }

  updateSongDots();
}

function playMusic() {
  if (!music) return;

  music.play()
    .then(() => updatePlayerState(true))
    .catch((error) => {
      updatePlayerState(false);
      console.warn(
        "Music could not be played. Check that the song files are beside index.html.",
        error
      );
    });
}

function pauseMusic() {
  if (!music) return;

  music.pause();
  updatePlayerState(false);
}

function toggleMusic() {
  if (!music) return;

  if (music.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

function nextSong() {
  if (!songs.length) return;

  const shouldResume = music && !music.paused;

  loadSong(currentSongIndex + 1);

  if (shouldResume) playMusic();
}

function previousSong() {
  if (!songs.length || !music) return;

  if (music.currentTime > 3) {
    music.currentTime = 0;
    return;
  }

  const shouldResume = !music.paused;

  loadSong(currentSongIndex - 1);

  if (shouldResume) playMusic();
}

function playSong(index) {
  if (index < 0 || index >= songs.length) return;

  loadSong(index);
  playMusic();
}

function createSongDots() {
  if (!songDots) return;

  songDots.innerHTML = "";

  songs.forEach((song, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "song-dot";
    dot.setAttribute("aria-label", `Play ${song.title}`);

    dot.addEventListener("click", () => playSong(index));

    songDots.appendChild(dot);
  });

  updateSongDots();
}

function startWebsite() {
  document.getElementById("story")?.scrollIntoView({
    behavior: "smooth"
  });

  if (music && music.paused) {
    playMusic();
  }
}

function createFloatingHearts() {
  const container = document.querySelector(".hearts");

  if (!container || heartTimer) return;

  heartTimer = window.setInterval(() => {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.4 ? "♡" : "✦";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${11 + Math.random() * 14}px`;

    const duration = 9 + Math.random() * 7;

    heart.style.animationDuration = `${duration}s`;

    container.appendChild(heart);

    window.setTimeout(() => heart.remove(), duration * 1000 + 500);
  }, 1900);
}

function createHearts() {
  const surprise = document.getElementById("surprise");

  if (surprise) {
    surprise.innerHTML =
      '<div class="surprise-message">A little reminder: you are loved. ♡</div>';
  }

  const container = document.querySelector(".hearts");

  if (!container) return;

  for (let i = 0; i < 28; i += 1) {
    window.setTimeout(() => {
      const heart = document.createElement("span");

      heart.className = "heart burst-heart";
      heart.textContent = Math.random() > 0.3 ? "♡" : "✦";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${16 + Math.random() * 16}px`;
      heart.style.animationDuration = `${3 + Math.random() * 2}s`;

      container.appendChild(heart);

      window.setTimeout(() => heart.remove(), 6000);
    }, i * 65);
  }
}

function openLetter() {
  const envelope = document.querySelector(".envelope");
  const letter = document.getElementById("letterContent");

  if (!envelope || !letter) return;

  const isOpen = envelope.classList.toggle("open");

  letter.classList.toggle("open", isOpen);
  letter.setAttribute("aria-hidden", String(!isOpen));

  const hint = document.querySelector(".envelope-hint");

  if (hint) {
    hint.textContent = isOpen
      ? "TAP THE ENVELOPE TO CLOSE"
      : "TAP TO OPEN THE LETTER";
  }
}

function openPhoto(element) {
  const viewer = document.getElementById("photoViewer");
  const largePhoto = document.getElementById("largePhoto");
  const image = element?.querySelector("img");

  if (!viewer || !largePhoto || !image) return;

  largePhoto.src = image.currentSrc || image.src;
  largePhoto.alt = image.alt;

  viewer.classList.add("active");
  document.body.classList.add("no-scroll");

  document.querySelector(".close-photo")?.focus();
}

function closePhoto() {
  const viewer = document.getElementById("photoViewer");

  if (!viewer) return;

  viewer.classList.remove("active");
  document.body.classList.remove("no-scroll");
}

function closeMenu() {
  const menu = document.getElementById("siteNav");
  const toggle = document.getElementById("menuToggle");

  menu?.classList.remove("open");
  toggle?.classList.remove("active");

  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Open navigation");
}

function initialiseReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  items.forEach((item) => observer.observe(item));
}

// Small hearts appear wherever the page is tapped.
document.addEventListener("click", (event) => {
  if (
    event.target.closest(".photo-viewer") ||
    event.target.closest(".menu-toggle")
  ) return;

  const container = document.querySelector(".hearts");

  if (!container) return;

  for (let i = 0; i < 3; i += 1) {
    const heart = document.createElement("span");

    heart.className = "tap-heart";
    heart.textContent = Math.random() > 0.35 ? "♡" : "✦";

    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;

    heart.style.setProperty(
      "--drift-x",
      `${Math.random() * 90 - 45}px`
    );

    heart.style.setProperty(
      "--drift-y",
      `${Math.random() * -95 - 30}px`
    );

    container.appendChild(heart);

    window.setTimeout(() => heart.remove(), 1200);
  }
});

// Website initialisation
document.addEventListener("DOMContentLoaded", () => {

  loadSong(0);
  createSongDots();
  createFloatingHearts();
  initialiseReveal();

  playButton?.addEventListener("click", toggleMusic);
  prevButton?.addEventListener("click", previousSong);
  nextButton?.addEventListener("click", nextSong);

  music?.addEventListener("ended", () => {
    loadSong(currentSongIndex + 1);
    playMusic();
  });

  music?.addEventListener("pause", () => updatePlayerState(false));
  music?.addEventListener("play", () => updatePlayerState(true));

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav?.classList.toggle("open") || false;

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Photo viewer
  const viewer = document.getElementById("photoViewer");

  viewer?.addEventListener("click", (event) => {
    if (event.target === viewer) closePhoto();
  });

  // Header scroll effect
  window.addEventListener("scroll", () => {
    document.getElementById("siteHeader")
      ?.classList.toggle("scrolled", window.scrollY > 70);
  }, {
    passive: true
  });

  // Escape key closes photo viewer and mobile menu
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePhoto();
      closeMenu();
    }
  });

});

// Allow HTML buttons to call these functions.
window.startWebsite = startWebsite;
window.createHearts = createHearts;
window.openLetter = openLetter;
window.openPhoto = openPhoto;
window.closePhoto = closePhoto;

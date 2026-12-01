const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const screens = $$(".screen");
const music = $("#bgMusic");
const musicToggle = $("#musicToggle");
let musicPlaying = false;
let toastTimer;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "galleryScreen") revealPhotos();
  if (id === "revealScreen") heartBurst();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

async function startMusic() {
  musicToggle.hidden = false;
  try {
    await music.play();
    musicPlaying = true;
    musicToggle.innerHTML = "♫ <span>Music on</span>";
  } catch {
    musicPlaying = false;
    musicToggle.innerHTML = "♫ <span>Tap for music</span>";
  }
}

$("#startButton").addEventListener("click", async () => {
  await startMusic();
  showScreen("galleryScreen");
  showToast("A little surprise, just for you. 💗");
});

musicToggle.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    musicToggle.innerHTML = "♫ <span>Music off</span>";
  } else {
    await startMusic();
  }
});

$$("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

function revealPhotos() {
  $$(".photo-card").forEach((card, index) => {
    card.style.animationDelay = (index * 110) + "ms";
  });
}

$$(".photo-frame img").forEach(img => {
  img.addEventListener("load", () => {
    img.classList.add("loaded");
    const placeholder = $(".photo-placeholder", img.parentElement);
    if (placeholder) placeholder.style.display = "none";
  });
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
  if (img.complete && img.naturalWidth > 0) img.classList.add("loaded");
});

$$(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = $("img", card);
    if (!img || !img.naturalWidth) {
      showToast("Your photo will look lovely here. Add it in assets/photos/ 💕");
      return;
    }
    $("#modalImage").src = img.src;
    $("#modalCaption").textContent = $("p", card)?.textContent || "A lovely memory";
    $("#photoModal").classList.add("open");
    $("#photoModal").setAttribute("aria-hidden", "false");
  });
});

function closePhoto() {
  $("#photoModal").classList.remove("open");
  $("#photoModal").setAttribute("aria-hidden", "true");
}
$("#modalClose").addEventListener("click", closePhoto);
$("#photoModal").addEventListener("click", event => {
  if (event.target.id === "photoModal") closePhoto();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePhoto();
});

$$(".choice-button").forEach(button => {
  button.addEventListener("click", () => {
    $$(".choice-button").forEach(choice => choice.classList.remove("selected"));
    button.classList.add("selected");
    $("#quizReply").textContent = button.dataset.reply;
    heartBurst(12);
  });
});

$("#envelopeButton").addEventListener("click", () => {
  const envelope = $("#envelopeButton");
  const paper = $("#letterPaper");
  const opened = paper.classList.toggle("visible");
  envelope.classList.toggle("open", opened);
  envelope.setAttribute("aria-label", opened ? "Close the love letter" : "Open the love letter");
  $(".final-next").classList.toggle("visible", opened);
  if (opened) showToast("A little note from the heart. 💌");
});

$("#giftButton").addEventListener("click", () => {
  const messages = [
    "Surprise! You are someone's favorite notification. 💗",
    "Reminder: you look extra lovely today. 🎀",
    "Sending you one pocket-sized hug. 🤗",
    "If smiles were stars, yours would fill the sky. ✨"
  ];
  showToast(messages[Math.floor(Math.random() * messages.length)]);
  heartBurst(9);
});

function heartBurst(amount = 24) {
  const layer = $("#floatingHearts");
  const symbols = ["♥", "♡", "✦", "✧"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = (10 + Math.random() * 80) + "vw";
    heart.style.fontSize = (12 + Math.random() * 22) + "px";
    heart.style.animationDuration = (2.4 + Math.random() * 2.2) + "s";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
}

function createAmbientDecor() {
  const sparkleLayer = $("#sparkleLayer");
  for (let i = 0; i < 22; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > .5 ? "✦" : "·";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = (8 + Math.random() * 13) + "px";
    sparkle.style.animationDelay = Math.random() * 3 + "s";
    sparkleLayer.appendChild(sparkle);
  }
}
createAmbientDecor();
setInterval(() => {
  if (document.hidden) return;
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 12) + "px";
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";
  $("#floatingHearts").appendChild(heart);
  setTimeout(() => heart.remove(), 13000);
}, 1500);

$("#replayButton").addEventListener("click", () => {
  showScreen("welcomeScreen");
  showToast("The little world is waiting for you again. ♡");
});

const reveal = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
  reveal.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add('active');
    }
  });
});

const bgm = document.getElementById("bgm");
let playing = false;
function toggleMusic() {
  playing ? bgm.pause() : bgm.play();
  playing = !playing;
}

document.addEventListener("mousemove", e => {
  const s = document.createElement("div");
  s.innerHTML = "✨";
  s.style.position = "fixed";
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  s.style.pointerEvents = "none";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 500);
});

// LOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 2000);
});

// POPUP
function closePopup(){
  document.getElementById("popup").style.display = "none";
}

// DARK MODE
function toggleMode(){
  document.body.classList.toggle("dark");
}

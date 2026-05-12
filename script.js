const hero = document.querySelector(".hero.slider");
const track = document.querySelector(".slider-track");

let index = 0;

function moveSlider() {
  index = (index + 1) % 3; // 3 gambar
  track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(moveSlider, 3000);


// scroll effect (tetap dari kamu)
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (hero) {
    if (scrollY > 50) {
      hero.classList.add("scrolled");
    } else {
      hero.classList.remove("scrolled");
    }
  }
});
// ======================================
// BUKA UNDANGAN
// ======================================

const buttonOpen = document.querySelector(".cover button");

const cover = document.querySelector(".cover");

buttonOpen.addEventListener("click", function () {
  cover.style.display = "none";

  document.body.style.overflow = "auto";

  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

// ======================================
// COUNTDOWN AKAD NIKAH
// ======================================

// Ubah tanggal sesuai jadwal akad

const weddingDate = new Date("Juli 31, 2026 09:00:00").getTime();

const countdown = setInterval(function () {
  const now = new Date().getTime();

  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("hari").innerHTML = days;

  document.getElementById("jam").innerHTML = hours;

  document.getElementById("menit").innerHTML = minutes;

  document.getElementById("detik").innerHTML = seconds;

  if (distance < 0) {
    clearInterval(countdown);

    document.getElementById("hari").innerHTML = "00";

    document.getElementById("jam").innerHTML = "00";

    document.getElementById("menit").innerHTML = "00";

    document.getElementById("detik").innerHTML = "00";
  }
}, 1000);

// ======================================
// LOADING
// ======================================

window.addEventListener("load", () => {
  document.body.style.overflow = "hidden";
});

// ======================================
// NAMA TAMU OTOMATIS
// ======================================

const urlParams = new URLSearchParams(window.location.search);

const guest = urlParams.get("to");

const guestName = document.getElementById("guestName");

if (guest) {
  guestName.innerHTML = guest;
}

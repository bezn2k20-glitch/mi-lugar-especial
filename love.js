document.addEventListener("DOMContentLoaded", () => {
  const CORRECT_PIN = "260222"; // CAMBIA TU CLAVE AQUÍ
  let enteredPin = "";
  let showPin = false;

  const pinDisplay = document.getElementById("pinDisplay");
  const lockScreen = document.getElementById("lock-screen");
  const mainContent = document.getElementById("main-content");
  const bgMusic = document.getElementById("bgMusic");
  const keypad = document.getElementById("keypad");
  const btnToggleEye = document.getElementById("btnToggleEye");
  const eyeIcon = document.getElementById("eyeIcon");
  const btnMusic = document.getElementById("btnMusic");
  const musicIcon = document.getElementById("musicIcon");

  function playAudio() {
    if (bgMusic) {
      bgMusic.volume = 0.8;
      const playPromise = bgMusic.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (musicIcon) musicIcon.className = "fas fa-music";
        }).catch((err) => {
          console.warn("Autoplay bloqueado por el navegador:", err);
          if (musicIcon) musicIcon.className = "fas fa-volume-mute";
        });
      }
    }
  }

  function updateDisplay() {
    if (!pinDisplay) return;
    if (showPin) {
      pinDisplay.innerText = enteredPin.padEnd(6, "-");
    } else {
      pinDisplay.innerText = "•".repeat(enteredPin.length) + "*".repeat(6 - enteredPin.length);
    }
  }

  if (btnToggleEye) {
    btnToggleEye.addEventListener("click", (e) => {
      e.stopPropagation();
      showPin = !showPin;
      if (eyeIcon) {
        eyeIcon.className = showPin ? "fas fa-eye" : "fas fa-eye-slash";
      }
      updateDisplay();
    });
  }

  function appendPin(num) {
    if (enteredPin.length < 6) {
      enteredPin += num;
      updateDisplay();
    }
    if (enteredPin.length === 6) {
      setTimeout(checkPin, 100);
    }
  }

  function clearPin() {
    if (enteredPin.length > 0) {
      enteredPin = enteredPin.slice(0, -1);
      updateDisplay();
    }
  }

  function checkPin() {
    if (enteredPin === CORRECT_PIN) {
      playAudio();

      lockScreen.style.opacity = "0";
      setTimeout(() => {
        lockScreen.style.display = "none";
        mainContent.style.display = "block";
        startCounter();
      }, 500);
    } else {
      alert("Clave incorrecta ❤️ Inténtalo de nuevo.");
      enteredPin = "";
      updateDisplay();
    }
  }

  if (keypad) {
    keypad.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-key");
      if (!btn) return;

      e.preventDefault();
      
      btn.classList.add("active");
      setTimeout(() => btn.classList.remove("active"), 150);

      const val = btn.getAttribute("data-val");
      if (val !== null) {
        appendPin(val);
      } else if (btn.id === "btn-clear") {
        clearPin();
      } else if (btn.id === "btn-check") {
        checkPin();
      }
    });
  }

  const flipCards = document.querySelectorAll(".flip-card");
  flipCards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });

  window.addEventListener("keydown", (e) => {
    if (lockScreen && lockScreen.style.display === "none") return;

    if ((e.key >= "0" && e.key <= "9") || (e.code >= "Numpad0" && e.code <= "Numpad9")) {
      const digit = e.key >= "0" && e.key <= "9" ? e.key : e.code.replace("Numpad", "");
      appendPin(digit);
      
      const btn = keypad ? keypad.querySelector(`[data-val="${digit}"]`) : null;
      if (btn) {
        btn.classList.add("active");
        setTimeout(() => btn.classList.remove("active"), 150);
      }
    } else if (e.key === "Backspace" || e.key === "Delete") {
      clearPin();
    } else if (e.key === "Enter" || e.code === "NumpadEnter") {
      checkPin();
    } else if (e.code === "Space") {
      e.preventDefault();
      if (btnToggleEye) btnToggleEye.click();
    }
  });

  if (btnMusic && bgMusic) {
    btnMusic.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          if (musicIcon) musicIcon.className = "fas fa-music";
        });
      } else {
        bgMusic.pause();
        if (musicIcon) musicIcon.className = "fas fa-volume-mute";
      }
    });
  }

  const startDate = new Date("2022-02-26T00:00:00");

  function startCounter() {
    setInterval(() => {
      const now = new Date();
      const diff = now - startDate;

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));
      const years = Math.floor(daysTotal / 365);
      const days = daysTotal % 365;

      if (document.getElementById("years")) {
        document.getElementById("years").innerText = years;
        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
      }
    }, 1000);
  }
});
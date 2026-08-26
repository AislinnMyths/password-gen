//* --------------------- IMPORTS ---------------------

import { createStrPass } from "./passwordGenerator.js";

//* --------------------- DOM REFS -----------------------

const slider = document.getElementById("range");
const genBtn = document.getElementById("genBtn");
const showBtn = document.getElementById("showBtn");
const copyBtn = document.getElementById("copyBtn");
const passOutput = document.getElementById("passOutput");
const themeBtn = document.getElementById("themeBtn");
const msgCopied = document.getElementById("msgCopied");
const sliderNumBox = document.getElementById("sliderNumBox");

//* --------------------- STATES-----------------------

let pass;

//* ------------------------- FUNCTIONS ----------------------

// Updates the CSS custom property that controls the slider fill
const handleInput = (el) => {
  const min = el.min || 13;
  const max = el.max || 25;
  const pct = ((el.value - min) / (max - min)) * 100;
  el.style.setProperty("--range-pct", pct + "%");
};

// Dynamically creates numbered span markers
function createSliderNum() {
  for (let i = 13; i <= 25; i++) {
    const num = document.createElement("span");
    num.className = "sliderNum";
    num.dataset.value = i;
    num.textContent = i;
    sliderNumBox.appendChild(num);
  }
}

//* --------------------- EVENT LISTENERS ----------------------------

slider.addEventListener("input", (e) => handleInput(e.target));


genBtn.addEventListener("click", () => {
  pass = createStrPass(slider.value);
  passOutput.value = "*".repeat(slider.value);
});

showBtn.addEventListener("click", () => {
  if (passOutput.value === pass) {
    passOutput.value = "*".repeat(slider.value);
    showBtn.innerHTML = '<i data-lucide="eye"></i>';
  } else {
    passOutput.value = pass;
    showBtn.innerHTML = '<i data-lucide="eye-off"></i>';
  }
  lucide.createIcons();
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(pass);
  msgCopied.style.display = "block";
  setTimeout(() => {
    msgCopied.style.display = "none";
  }, 3000);
});

themeBtn.addEventListener("click", () => {
  if (document.documentElement.hasAttribute("data-theme")) {
    document.documentElement.removeAttribute("data-theme");
    themeBtn.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.innerHTML = '<i data-lucide="moon"></i>';
  }
  lucide.createIcons();
});

//* --------------------- INIT ----------------------------


handleInput(slider);

createSliderNum();
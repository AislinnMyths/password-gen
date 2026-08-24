//* --------------------- IMPORTS ---------------------

import {
  buildPassword,
  shuffleArray,
  verifyPass,
  createStrPass
} from "./passwordGenerator.js";

//* ----------------------------------- DOM REFS -------------------------------------

const slider = document.getElementById("range");

//* ----------------------------------- UI -------------------------------------

// SLIDER
const handleInput = (el) => {
  const min = el.min || 13;
  const max = el.max || 25;
  const pct = ((el.value - min) / (max - min)) * 100;
  el.style.setProperty("--range-pct", pct + "%");
};

//* ----------------------------------- EVENT LISTENERS -------------------------------------

slider.addEventListener("input", (e) => handleInput(e.target));
handleInput(slider);

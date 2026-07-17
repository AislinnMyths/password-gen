

// SLIDER

const slider = document.getElementById("range");

const handleInput = (el) => {
  const min = el.min || 13;
  const max = el.max || 25;
  const pct = (el.value - min) / (max - min) * 100;
  el.style.setProperty('--range-pct', pct + '%');
};

slider.addEventListener('input', (e) => handleInput(e.target));
handleInput(slider);
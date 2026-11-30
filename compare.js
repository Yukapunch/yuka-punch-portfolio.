document.querySelectorAll('.cmp-frame input').forEach(slider => {
  function update() { slider.parentElement.style.setProperty('--split', slider.value + '%'); }
  slider.addEventListener('input', update);
  update();
});
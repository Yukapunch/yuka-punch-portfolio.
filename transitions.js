for (const group of document.querySelectorAll('.transition-cues')) {
  const video = group.closest('figure').querySelector('video');
  const buttons = [...group.querySelectorAll('button')];
  let pending = null;
  function seek() {
    if (pending !== null) {
      video.currentTime = pending;
      pending = null;
    }
  }
  video.addEventListener('loadedmetadata', seek);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const other of document.querySelectorAll('.gallery video')) {
        if (other !== video && !other.paused) other.pause();
      }
      pending = Number(button.dataset.start);
      if (video.readyState >= 1) seek();
      video.play().catch(() => {});
    });
  }
  video.addEventListener('timeupdate', () => {
    for (const button of buttons) {
      const start = Number(button.dataset.start);
      button.classList.toggle('current', video.currentTime >= start && video.currentTime < start + 3.5);
    }
  });
}

// Replaces a "To capture" box with the image or video once the file exists.
document.querySelectorAll('.slot').forEach(function (slot) {
  var src = slot.dataset.src;
  var video = /\.(mp4|webm)$/i.test(src);
  var el = document.createElement(video ? 'video' : 'img');
  el.addEventListener(video ? 'loadedmetadata' : 'load', function () {
    slot.classList.add('filled');
    slot.replaceChildren(el);
  });
  if (video) { el.controls = true; el.preload = 'metadata'; } else { el.alt = slot.querySelector('p').textContent; }
  el.src = src;
});

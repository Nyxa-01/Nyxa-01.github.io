/* Luxcordia site script. Code: Apache-2.0.
   One job: let visitors pause the slow background drift (WCAG 2.2.2).
   No tracking, no storage beyond this tab, no network requests. */
(function () {
  var btn = document.querySelector('.motion-toggle');
  if (!btn) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // motion already off; keep the button hidden
  btn.hidden = false;
  btn.addEventListener('click', function () {
    var paused = document.body.classList.toggle('motion-paused');
    btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    btn.textContent = paused ? btn.getAttribute('data-label-play') : btn.getAttribute('data-label-pause');
  });
})();

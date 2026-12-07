// Renders the problem sections from assets/problems.js and handles the mobile menu.
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function details(label, html) {
    return html ? '<details><summary>' + label + '</summary><div class="solution">' + html + '</div></details>' : '';
  }

  function answerBlock(answer) {
    return answer ? '<p class="answer"><strong>Answer.</strong> ' + answer + '</p>' : '';
  }

  function competitionCard(p) {
    var comp = '<div class="version version-comp">' +
      '<div class="version-label">As it appeared in competition</div>' +
      '<div class="statement">' + p.statement + '</div></div>';
    var orig = p.original ?
      '<div class="version version-orig">' +
      '<div class="version-label">My original proposal</div>' +
      '<div class="statement">' + p.original.statement + '</div></div>' : '';
    return '<article class="problem featured" id="' + esc(p.id) + '">' +
      '<div class="tags"><span class="tag tag-gold">' + esc(p.competition) + ' \u00b7 ' + esc(p.label) + '</span>' +
      (p.area ? '<span class="tag">' + esc(p.area) + '</span>' : '') + '</div>' +
      '<div class="problem-head"><h3>' + esc(p.title) + '</h3></div>' +
      (p.note ? '<p class="source-note">' + p.note + '</p>' : '') +
      '<div class="versions' + (orig ? ' two' : '') + '">' + comp + orig + '</div>' +
      (p.originalNote ? '<p class="original-note">' + p.originalNote + '</p>' : '') +
      details('Answer &amp; solution', answerBlock(p.answer) + (p.solution || '')) +
      (p.original && p.original.solution ? details('Solution of my original proposal, part (b)', p.original.solution) : '') +
      '</article>';
  }

  function galleryCard(p) {
    return '<article class="problem" id="' + esc(p.id) + '">' +
      '<div class="tags">' + (p.area ? '<span class="tag">' + esc(p.area) + '</span>' : '') +
      (p.year ? '<span class="tag">' + esc(p.year) + '</span>' : '') + '</div>' +
      '<div class="problem-head"><h3>' + esc(p.title) + '</h3></div>' +
      '<div class="statement">' + p.statement + '</div>' +
      (p.solution ? details('Solution', answerBlock(p.answer) + p.solution) : answerBlock(p.answer)) +
      '</article>';
  }

  var comp = document.getElementById('competition-problems');
  if (comp && window.COMPETITION_PROBLEMS) {
    comp.innerHTML = window.COMPETITION_PROBLEMS.filter(function (p) { return p.published !== false; }).map(competitionCard).join('');
  }
  var gal = document.getElementById('gallery-problems');
  if (gal && window.GALLERY_PROBLEMS) {
    gal.innerHTML = window.GALLERY_PROBLEMS.filter(function (p) { return p.published !== false; }).map(galleryCard).join('');
  }

  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

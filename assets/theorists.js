// Renders the People directory from theorists-data.js
(function () {
  var data = window.PTN_INSTITUTIONS || [];
  var list = document.getElementById('directory');
  var search = document.getElementById('dir-search');
  var count = document.getElementById('dir-count');
  var chips = document.querySelectorAll('.chip[data-inst]');
  var inst = 'All';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : '#'; }

  function render() {
    var q = (search.value || '').trim().toLowerCase();
    var html = '', n = 0;
    data.forEach(function (i) {
      if (inst !== 'All' && i.name !== inst) return;
      var people = (i.people || []).filter(function (p) {
        return !q || [p.name, p.role, p.interests].join(' ').toLowerCase().indexOf(q) > -1;
      });
      if (!people.length) return;
      n += people.length;
      html += '<section class="inst"><h2><a href="' + esc(safeUrl(i.dept)) + '" rel="noopener">' + esc(i.name) + '</a></h2><ul class="people">' +
        people.map(function (p) {
          return '<li><a class="name" href="' + esc(safeUrl(p.url || i.dept)) + '" rel="noopener">' + esc(p.name) + '</a>' +
            (p.role ? '<span class="role">' + esc(p.role) + '</span>' : '') +
            (p.interests ? '<span class="interests">' + esc(p.interests) + '</span>' : '') + '</li>';
        }).join('') + '</ul></section>';
    });
    list.innerHTML = html || '<p class="empty">No matches.</p>';
    count.textContent = n + (n === 1 ? ' person' : ' people');
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      inst = c.getAttribute('data-inst');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      render();
    });
  });
  search.addEventListener('input', render);
  render();
})();

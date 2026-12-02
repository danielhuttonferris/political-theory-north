// Renders the theorists directory from theorists-data.js
(function () {
  var data = window.PTN_INSTITUTIONS || [];
  var list = document.getElementById('directory');
  var search = document.getElementById('dir-search');
  var count = document.getElementById('dir-count');
  var chips = document.querySelectorAll('.chip[data-region]');
  var region = 'All';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : '#'; }

  function render() {
    var q = (search.value || '').trim().toLowerCase();
    var html = '', people = 0, insts = 0;
    data.forEach(function (inst) {
      if (region !== 'All' && inst.region !== region) return;
      var instText = (inst.name + ' ' + inst.city).toLowerCase();
      var matches = (inst.people || []).filter(function (p) {
        if (!q) return true;
        return (p.name + ' ' + p.role + ' ' + p.interests).toLowerCase().indexOf(q) > -1 || instText.indexOf(q) > -1;
      });
      if (q && !matches.length && instText.indexOf(q) === -1) return;
      insts++; people += matches.length;
      html += '<article class="card inst">' +
        '<span class="region">' + esc(inst.region) + ' · ' + esc(inst.city) + '</span>' +
        '<h3><a href="' + esc(safeUrl(inst.dept)) + '" rel="noopener">' + esc(inst.name) + '</a></h3>';
      if (matches.length) {
        html += '<ul class="people">' + matches.map(function (p) {
          return '<li><a class="name" href="' + esc(safeUrl(p.url || inst.dept)) + '" rel="noopener">' + esc(p.name) + '</a>' +
            (p.role ? ' · ' + esc(p.role) : '') +
            (p.interests ? '<span class="interests">' + esc(p.interests) + '</span>' : '') + '</li>';
        }).join('') + '</ul>';
      } else {
        html += '<p class="empty">Profiles coming soon. Work here? <a href="mailto:political.theory.north@gmail.com?subject=Add%20me%20to%20the%20directory">Add yourself</a>.</p>';
      }
      html += '</article>';
    });
    list.innerHTML = html || '<p class="empty">No matches. Try a different search.</p>';
    count.textContent = people + (people === 1 ? ' theorist' : ' theorists') + ' listed across ' + insts + (insts === 1 ? ' institution' : ' institutions');
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      region = c.getAttribute('data-region');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      render();
    });
  });
  search.addEventListener('input', render);
  render();
})();

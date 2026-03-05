(function () {
  'use strict';

  function ensureOverlay() {
    var overlay = document.getElementById('code-modal-overlay');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'code-modal-overlay';
    overlay.className = 'code-modal-overlay';
    overlay.innerHTML =
      '<div class="code-modal-box">' +
      '  <div class="code-modal-header">' +
      '    <span class="code-modal-title" id="code-modal-title"></span>' +
      '    <button type="button" class="code-modal-close" id="code-modal-close" aria-label="Close">&#215;</button>' +
      '  </div>' +
      '  <div class="code-modal-body"><pre><code id="code-modal-content"></code></pre></div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.remove('open');
    });
    overlay.querySelector('.code-modal-box').addEventListener('click', function (e) {
      e.stopPropagation();
    });
    overlay.querySelector('#code-modal-close').addEventListener('click', function () {
      overlay.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        overlay.classList.remove('open');
      }
    });
    return overlay;
  }

  function showCodeModal(content, title) {
    var overlay = ensureOverlay();
    document.getElementById('code-modal-title').textContent = title || 'Reference code';
    document.getElementById('code-modal-content').textContent = content;
    overlay.classList.add('open');
  }

  function handleCodeClick(e) {
    var btn = e.target.closest && e.target.closest('.code-tag');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var inlineId = btn.getAttribute('data-code-inline');
    var title = btn.getAttribute('data-code-title') || 'Code';
    if (inlineId) {
      var el = document.getElementById(inlineId);
      if (el) {
        var content = el.content ? el.content.textContent : el.textContent;
        if (el.getAttribute('data-code-title')) title = el.getAttribute('data-code-title');
        showCodeModal(content || '', title);
        return;
      }
    }
    var src = btn.getAttribute('data-code-src');
    if (!src) return;
    showCodeModal('Loading…', title);
    fetch(src)
      .then(function (r) {
        if (!r.ok) throw new Error(r.statusText);
        return r.text();
      })
      .then(function (text) {
        showCodeModal(text, title);
      })
      .catch(function (err) {
        showCodeModal('# Failed to load: ' + src + '\n' + String(err), title);
      });
  }

  function init() {
    document.body.addEventListener('click', handleCodeClick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

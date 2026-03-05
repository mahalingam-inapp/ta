(function () {
  'use strict';

  function ensureDemoOverlay() {
    var overlay = document.getElementById('demo-modal-overlay');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'demo-modal-overlay';
    overlay.className = 'demo-modal-overlay';
    overlay.innerHTML =
      '<div class="demo-modal-box">' +
      '  <div class="demo-modal-header">' +
      '    <span class="demo-modal-title" id="demo-modal-title"></span>' +
      '    <button type="button" class="demo-modal-close" id="demo-modal-close" aria-label="Close">&#215;</button>' +
      '  </div>' +
      '  <div class="demo-modal-body"><iframe id="demo-modal-iframe" title="Interactive demo"></iframe></div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.remove('open');
    });
    overlay.querySelector('.demo-modal-box').addEventListener('click', function (e) {
      e.stopPropagation();
    });
    overlay.querySelector('#demo-modal-close').addEventListener('click', function () {
      overlay.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        overlay.classList.remove('open');
      }
    });
    return overlay;
  }

  function openDemo(options, title) {
    var overlay = ensureDemoOverlay();
    document.getElementById('demo-modal-title').textContent = title || 'Demo';
    var iframe = document.getElementById('demo-modal-iframe');
    if (options.srcdoc != null) {
      iframe.srcdoc = options.srcdoc;
      iframe.removeAttribute('src');
    } else if (options.src) {
      iframe.src = options.src;
      iframe.removeAttribute('srcdoc');
    }
    overlay.classList.add('open');
  }

  function handleDemoClick(e) {
    var btn = e.target.closest && e.target.closest('.demo-tag');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var title = btn.getAttribute('data-demo-title') || 'Demo';
    var inlineId = btn.getAttribute('data-demo-inline');
    if (inlineId) {
      var el = document.getElementById(inlineId);
      var html = null;
      if (el) {
        if (el.tagName === 'SCRIPT' && el.type !== 'text/javascript') html = el.textContent;
        else if (el.tagName === 'TEMPLATE' && el.content) html = Array.prototype.map.call(el.content.childNodes, function (n) { return n.outerHTML || n.textContent; }).join('');
      }
      if (html) {
        html = html.replace(/<\s*\\?\s*\/\s*script\s*>/gi, '</script>');
        openDemo({ srcdoc: html }, title);
      }
      return;
    }
    var src = btn.getAttribute('data-demo-src');
    if (src) openDemo({ src: src }, title);
  }

  function init() {
    document.body.addEventListener('click', handleDemoClick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

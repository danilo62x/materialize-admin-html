/* ===== MaterializeCSS bootstrap =====
   Initializes all Materialize components (dropdowns, modals, selects,
   tabs, collapsibles, tooltips, sidenav, etc.) once the DOM is ready.
   layout.js runs synchronously and rewrites #app before DOMContentLoaded,
   and the per-page inline scripts inject their markup synchronously too,
   so a single M.AutoInit() on DOMContentLoaded covers the whole page.
   global.reinitMaterialize() can be called after dynamically inserting
   new Materialize markup (e.g. re-rendered fragments). */
(function (global) {
  function autoInit(root) {
    if (typeof global.M === 'undefined' || !global.M.AutoInit) return;
    try {
      global.M.AutoInit(root || document.body);
    } catch (_) {}
  }

  global.reinitMaterialize = function (root) {
    autoInit(root);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { autoInit(); });
  } else {
    autoInit();
  }
})(window);

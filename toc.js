// Marks the section being read in the "On this page" menu.
(function () {
  var links = [].slice.call(document.querySelectorAll(".toc a"));
  var items = links.map(function (a) {
    return { link: a, target: document.getElementById(a.getAttribute("href").slice(1)) };
  }).filter(function (item) { return item.target; });
  if (!items.length) return;
  var chosen = null, waiting = false;

  function mark(item) {
    items.forEach(function (other) {
      if (other === item) other.link.setAttribute("aria-current", "location");
      else other.link.removeAttribute("aria-current");
    });
  }
  function update() {
    waiting = false;
    if (chosen) return mark(chosen);
    var page = document.documentElement, current = items[0];
    items.forEach(function (item) {
      if (item.target.getBoundingClientRect().top <= 140) current = item;
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 2) current = items[items.length - 1];
    mark(current);
  }
  function queue() {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }
  }
  // A clicked section stays marked until the reader scrolls, because the last ones may not reach the top.
  items.forEach(function (item) {
    item.link.addEventListener("click", function () { chosen = item; mark(item); });
  });
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (type) {
    window.addEventListener(type, function (event) {
      if (type === "pointerdown" && event.target.closest && event.target.closest(".toc")) return;
      if (type === "keydown" && (event.key === "Enter" || event.key === "Tab")) return;
      chosen = null;
    }, { passive: true });
  });
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
})();

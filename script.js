(function () {
  var header = document.querySelector(".site-header");
  var nav = document.getElementById("nav");
  var toggle = document.querySelector("[data-nav-toggle]");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Show honest "photo pending" if asset files are not on disk yet.
  document.querySelectorAll(".photo-frame img").forEach(function (img) {
    var missing = img.parentElement.querySelector(".photo-missing");
    function showMissing() {
      img.classList.add("is-missing");
      if (missing) missing.hidden = false;
    }
    img.addEventListener("error", showMissing);
    if (img.complete && img.naturalWidth === 0) {
      showMissing();
    }
  });
})();

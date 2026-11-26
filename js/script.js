(function () {
  var stage = document.getElementById("menu-stage");
  var slides = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
  var live = document.getElementById("carousel-live");
  var active = 2;

  function layout(announce) {
    var n = slides.length;
    var cardW = slides[0].getBoundingClientRect().width;
    var narrow = window.innerWidth < 760;
    var step = cardW * (narrow ? 0.62 : 0.74);

    slides.forEach(function (slide, i) {
      var offset = i - active;
      if (offset > n / 2) offset -= n;
      if (offset < -n / 2) offset += n;
      var abs = Math.abs(offset);
      var scale = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.74;
      var hidden = narrow && abs > 1;
      var opacity = hidden ? 0 : abs === 0 ? 1 : abs === 1 ? 1 : 0.72;
      var rot = offset * (narrow ? -8 : -10);
      slide.style.transform = "translateX(" + (offset * step) + "px) scale(" + scale + ") rotateY(" + rot + "deg)";
      slide.style.opacity = String(opacity);
      slide.style.zIndex = String(10 - abs);
      slide.style.pointerEvents = hidden ? "none" : "auto";
      slide.classList.toggle("is-active", offset === 0);
      slide.setAttribute("aria-hidden", hidden ? "true" : "false");

      var select = slide.querySelector(".slide-select");
      var order = slide.querySelector(".btn");
      if (select) {
        select.tabIndex = offset === 0 || hidden ? -1 : 0;
        select.setAttribute("aria-pressed", offset === 0 ? "true" : "false");
        select.setAttribute("aria-label", offset === 0 ? slide.dataset.name + ", sedang ditampilkan" : "Tampilkan " + slide.dataset.name);
      }
      if (order) order.tabIndex = offset === 0 ? 0 : -1;
    });

    if (announce) live.textContent = slides[active].dataset.name;
  }

  stage.addEventListener("click", function (e) {
    var btn = e.target.closest(".slide-select");
    if (!btn) return;
    active = Number(btn.closest(".slide").dataset.index);
    layout(true);
  });

  document.getElementById("prev").addEventListener("click", function () {
    active = (active - 1 + slides.length) % slides.length;
    layout(true);
  });

  document.getElementById("next").addEventListener("click", function () {
    active = (active + 1) % slides.length;
    layout(true);
  });

  document.getElementById("menu").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (!e.target.closest(".carousel-clip")) return;
    e.preventDefault();
    active = (active + (e.key === "ArrowRight" ? 1 : -1) + slides.length) % slides.length;
    layout(true);
  });

  window.addEventListener("resize", function () { layout(false); });
  layout(false);

  var status = document.getElementById("openStatus");
  var now = new Date();
  var mins = now.getHours() * 60 + now.getMinutes();
  var open = mins >= 8 * 60 && mins < 21 * 60;
  var days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  status.classList.toggle("is-open", open);
  status.querySelector("[data-open-label]").textContent = open ? "Buka hari ini" : "Tutup hari ini";
  status.querySelector("[data-open-sub]").textContent = days[now.getDay()] + " · 08.00–21.00";
  status.setAttribute("role", "status");
  status.setAttribute("aria-label", (open ? "Buka hari ini" : "Tutup hari ini") + ", " + days[now.getDay()] + " 08.00 sampai 21.00");
})();

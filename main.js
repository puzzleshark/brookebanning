// Video facades: load the real embed only when clicked (keeps pages fast).
document.querySelectorAll(".facade").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var frame = document.createElement("iframe");
    frame.src = btn.dataset.embed + "?autoplay=1";
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.title = btn.getAttribute("aria-label") || "Video";
    btn.replaceWith(frame);
  });
});

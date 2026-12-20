const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const menu = $(".menu"),
  nav = $("nav");
function show(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => show(!nav.classList.contains("open"));
$("header").addEventListener("click", (e) => {
  if (e.target.closest("a")) show(false);
});
document.onkeydown = (e) => {
  if (e.key === "Escape") show(false);
};
const observer = new ResizeObserver((items) =>
  items.forEach(({ target: e, contentRect: r }) => {
    let [w, h, x, y, a, b] = e.dataset.rect.split(",").map(Number),
      s = Math.max(r.width / a, r.height / b);
    Object.assign(e.firstElementChild.style, {
      width: w * s + "px",
      height: h * s + "px",
      left: (r.width - a * s) / 2 - x * s + "px",
      top: (r.height - b * s) * 0.22 - y * s + "px",
    });
  }),
);
function watch() {
  all(".photo").forEach((e) => observer.observe(e));
}

watch();
window.addEventListener("pageshow", () => show(false));

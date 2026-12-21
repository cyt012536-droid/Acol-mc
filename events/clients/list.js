const searchBox = $(".tools input"),
  categoryButtons = all(".categories button");
const simplify = (s) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9\u3400-\u9fff+]/g, "")
    .replaceAll("匯", "滙");
let currentGroup = "all";
function refresh() {
  let count = 0;
  let term = simplify(searchBox.value);
  categoryButtons.forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.id === currentGroup),
  );
  all(".clientgroup").forEach((g) => {
    let visible = 0;
    for (const list of g.querySelectorAll("ul")) {
      let size = 0;
      for (const li of list.children) {
        li.hidden =
          (currentGroup !== "all" && currentGroup !== g.dataset.group) ||
          !simplify(li.textContent + " " + li.dataset.term).includes(term);
        if (!li.hidden) size++;
      }
      list.hidden = !size;
      visible += size;
    }
    g.hidden = !visible;
    count += visible;
  });
  $("#result").textContent = count
    ? "顯示 " + count + " 項，共 " + all(".clientgroup li").length + " 項"
    : "沒有符合的項目，請試試其他關鍵字或重設分類。";
}
categoryButtons.forEach(
  (b) =>
    (b.onclick = () => {
      currentGroup = b.dataset.id;
      refresh();
    }),
);
searchBox.oninput = refresh;
$("#reset").onclick = () => {
  currentGroup = "all";
  searchBox.value = "";
  refresh();
};
window.addEventListener("pageshow", refresh);

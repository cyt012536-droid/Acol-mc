const params = new URLSearchParams(location.search);
const form = $("#contact form");
const candidates = all("#mc input");
$("#kind").selectedIndex = Math.max(
  0,
  ["wedding", "events", "academy"].indexOf(params.get("service")),
);
const selected = (params.get("mc") || "").toLowerCase();
for (const box of candidates)
  box.checked = box.value.toLowerCase().split(" ")[0] === selected;

function hours() {
  const start = $("#start").value,
    end = $("#end").value;
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const nextDay = start && end && end < start;
  const length =
    start && end ? minutes(end) - minutes(start) + (nextDay ? 1440 : 0) : 0;
  const summary = length
    ? "共 " +
      (Math.floor(length / 60) ? Math.floor(length / 60) + " 小時" : "") +
      (length % 60 ? " " + (length % 60) + " 分鐘" : "")
    : "";
  $("#duration").textContent = (nextDay ? "翌日結束，" : "") + summary;
  $("#end").setCustomValidity(
    start && start === end ? "請選擇不同的開始及結束時間。" : "",
  );
  if (!start && !end) return "待定";
  return (
    (start || "待定") +
    " 至 " +
    (nextDay ? "翌日 " : "") +
    (end || "待定") +
    (summary ? "（" + summary + "）" : "")
  );
}

function updateEnquiry() {
  const kind = $("#kind").value,
    event = kind === "活動司儀",
    course = kind === "司儀培訓";
  document.documentElement.classList.toggle("event", event);
  for (const el of all("[data-book]")) el.hidden = course;
  $("#topicRow").hidden = !event;
  $("#more").placeholder = course
    ? "想了解的課程及學習方向"
    : event
      ? "出席人數、流程或嘉賓安排"
      : "午宴或晚宴、賓客人數或儀式安排";
  const lines = [
    course
      ? "你好 ACOL！想查詢司儀培訓課程資料。"
      : "你好 ACOL！想查詢" + kind + "的檔期及報價。",
  ];
  $("#end").setCustomValidity("");
  if (!course) {
    const required = all("input[name=language]:checked").map((b) => b.value);
    const eligible = [],
      removed = [];
    for (const box of candidates) {
      const ok = required.every((l) =>
        box.dataset.languages.split(",").includes(l),
      );
      box.disabled = box.parentElement.hidden = !ok;
      if (!ok && box.checked) {
        removed.push(box.value);
        box.checked = false;
      }
      if (ok) eligible.push(box);
    }
    $("#match").textContent =
      (required.length ? "可用全部所選語言主持" : "全部司儀") +
      " · " +
      eligible.length +
      " 位" +
      (removed.length
        ? "。已取消不符合語言要求的選擇（" + removed.join("、") + "）"
        : "");
    if (event) lines.push("活動主題：" + ($("#topic").value.trim() || "待定"));
    lines.push(
      "活動日期：" + ($("#day").value || "待定"),
      "場地：" + ($("#venue").value.trim() || "待定"),
      "需要司儀的服務時間：" + hours(),
      "主持語言：" + (required.join("、") || "待定"),
      "心水司儀：" +
        (eligible
          .filter((b) => b.checked)
          .map((b) => b.value)
          .join("、") || "請團隊推薦"),
    );
  }
  if ($("#more").value.trim())
    lines.push("其他資料：" + $("#more").value.trim());
  lines.push("謝謝！");
  const message = lines.join("\n");
  $("#draft").textContent = message;
  $("#waNumber").href =
    "https://wa.me/85257114627?text=" + encodeURIComponent(message);
}
form.addEventListener("input", updateEnquiry);
form.addEventListener("change", (e) => {
  if (e.target.type !== "checkbox") updateEnquiry();
});
$("#waNumber").onclick = (e) => {
  updateEnquiry();
  if (!form.reportValidity()) e.preventDefault();
};
form.onsubmit = (e) => {
  e.preventDefault();
  updateEnquiry();
  if (form.reportValidity()) location.assign($("#waNumber").href);
};
window.addEventListener("pageshow", updateEnquiry);
updateEnquiry();

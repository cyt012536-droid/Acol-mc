function makeEnquiry({ kind, day, venue, mc, more }) {
  const course = kind === "司儀培訓";
  const lines = [
    course
      ? "你好 ACOL！想查詢司儀培訓課程資料。"
      : "你好 ACOL！想查詢" + kind + "的檔期及報價。",
  ];
  if (!course) {
    lines.push(
      "活動日期：" + (day || "待定"),
      "場地：" + (venue.trim() || "待定"),
      "心水司儀：" + mc,
    );
  }
  if (more.trim()) lines.push("其他資料：" + more.trim());
  lines.push("謝謝！");
  const message = lines.join("\n");
  return {
    message,
    url: "https://wa.me/85257114627?text=" + encodeURIComponent(message),
  };
}

function updateEnquiry() {
  const fields = Object.fromEntries(
    ["kind", "day", "venue", "mc", "more"].map((id) => [
      id,
      document.getElementById(id).value,
    ]),
  );
  const { message, url } = makeEnquiry(fields);
  $("#draft").textContent = message;
  $("#waNumber").href = url;
  return url;
}

const enquiryForm = $("#contact form");
for (const event of ["input", "change"])
  enquiryForm.addEventListener(event, updateEnquiry);
$("#waNumber").addEventListener("click", updateEnquiry);
enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.assign(updateEnquiry());
});
window.addEventListener("pageshow", updateEnquiry);
updateEnquiry();

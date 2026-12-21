# ACOL • Emcee | Academy

完整靜態網站，含 23 個頁面。HTML、CSS、JavaScript 和圖片可以直接修改，毋須安裝套件或編譯。

## 從上一版更新

已有 ACOL-GitHub.zip 版本可只用 ACOL-Update.zip。先解壓縮，將資料夾內所有檔案和子資料夾一併拖入原儲存庫最外層，保留原結構。不要先刪舊檔。若你曾自行修改同名檔案，先比較內容，避免覆蓋修改。提交後檢查 contact/、team/、work/events/ 和 events/clients/。

## 完整版首次上載

ACOL-Full.zip 解壓後，先上載除了 brand-logos、marks、moments 之外的所有內容，再單獨上載 brand-logos 資料夾，最後上載 marks 和 moments 資料夾。每批按一次 Commit changes。index.html 應在最外層。

## 活動及品牌

moments 內的 24 張相片取自 MC Jasmine CV 2026。檔名第一個數字為 PDF 頁碼。品牌名單保留履歷第 2、3 頁資料，另加入第 18、31、32、50 頁的活動相關單位。品牌和場地並非全部為直接客戶。
名單 156 項中有 145 項附標誌。未確認獨立標誌的項目包括 rather、恒生保險、宏利投資、豐資源、創新科技及工業局、香港認可處、YMCA、都市日報、K11 MUSEA、置富都會及都會駅。對外發佈前請核對相片及標誌使用權。
主持語言在 contact/index.html 各個司儀核取方塊的 data-languages 中設定，以半形逗號分隔。更新時同步修改 team/index.html 和個人頁。

## 本機預覽

如已安裝 Python 3，在 index.html 所在資料夾開啟終端機，執行以下指令，在瀏覽器打開 http://127.0.0.1:8000/ 。完成後按 Control + C 停止。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## 修改網站

- 首頁在 index.html，各子頁在所屬資料夾的 index.html。共用外觀和選單程式在 site.css 和 site.js。
- about 和 founder 為中英介紹，team 為司儀介紹，wedding 和 events 為婚禮及活動服務。
- events/clients 為品牌名單及搜尋功能。logo-sources.json 記錄標誌來源。
- contact/index.html 是查詢表格，contact/enquiry.js 會將填寫內容帶入 WhatsApp，客人須自行按傳送。更改電話時請全文搜尋 85257114627，並同步更新頁面顯示的號碼。
- 保留了預覽版的 noindex,nofollow。如希望搜尋器收錄正式網站，請在正式上線前移除各 HTML 的 robots 限制。
- 上載程式碼不會改動現有 ACOL 網站，如已啟用 GitHub Pages 或自動部署，提交後可觸發網站更新。正式商業網站請選用容許相關商業用途的靜態網站寄存服務。

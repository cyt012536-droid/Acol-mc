# ACOL • Emcee | Academy

完整靜態網站，含 23 個頁面。HTML、CSS、JavaScript 和圖片可以直接修改，毋須安裝套件或編譯。

## 上載到 GitHub

先解壓縮，建立一個空白儲存庫。如只供團隊保存原始碼，建議選 Private。相片和品牌標誌也會隨儲存庫一同分享。

1. 在儲存庫首頁選 uploading an existing file 或 Add file → Upload files。打開解壓後的資料夾，先拖入除 brand-logos 外的所有檔案和資料夾，然後按 Commit changes。
2. 返回儲存庫首頁，再用 Add file → Upload files，將整個 brand-logos 資料夾拖入並提交。保留 events/clients/logos 內的另一部分標誌。
3. 確認首頁能直接看到 index.html、site.css、site.js、brand-logos、events 和 team。不要上載 ZIP 或多包一層外殼資料夾。

使用 GitHub Desktop 亦可一次過將全部內容複製到已複製至電腦的儲存庫，按 Commit to main，再按 Push origin。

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
- 上載程式碼不會改動現有 ACOL 網站，亦不會自動發佈新網站。正式商業網站請選用容許相關商業用途的靜態網站寄存服務。

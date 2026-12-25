# FormLab ｜雙語健身知識與個人訓練平台

人工智慧導論期末個人專題 · Fitness knowledge and explainable workout planning

直接以瀏覽器開啟 index.html。相片和程式都放在專案中，不需要 API 金鑰、安裝套件或啟動後端。右上角 EN / 中文 切換語言。

## 一分鐘展示

1. 選「建立 AI 課表」，以初學者、增加肌力、每週三天、徒手、20 分鐘產生課表。查看週一、三、五的安排。
2. 改選提升心肺，觀察其餘兩天改成快走。再選啞鈴，把時間改成 30 分鐘，比較動作清單。
3. 點一個動作查看說明，記錄組數、次數和負重。在「我的空間」輸入兩天體重，查看趨勢。
4. 切換英文，展示同一份紀錄。可在動作庫點選正背面示意圖或肌群標籤。

## AI 如何做決策

本專案採用 Vibe Coding，由學生提出使用情境、指定視覺風格、雙語與功能需求，生成式 AI 協助撰寫程式、素材、內容與測試。網站執行時使用規則式專家系統，沒有訓練模型、線上對話或付費推論。

- 知識庫在 data.js，包含動作、器材、肌群、注意事項與雙語文章。
- app.js 的 infer 函式將問卷條件映射至一週時段，先依目標分配肌力日，再填入有氧活動。肌力取向最多排三個分開的肌力日，心肺取向保留一個，其餘排快走。
- 沒有啞鈴就排除所有負重動作。短時段選三個動作，較長時段選六個。初學或 20 分鐘安排一組，其餘安排兩組。畫面列出命中規則的理由。
- 這些是教學用設計規則，無法評估傷病、動作品質或個人心肺風險。天數、時間和動作數是範例，未經臨床驗證。動作圖為部位索引。
- 測試涵蓋 3 種目標 × 2 種器材 × 4 種天數 × 2 種經驗 × 3 種時長。若電腦有 Node.js，可在專案資料夾執行 node test.cjs 驗證兩種語言。

## 功能與限制

- 六類知識、11 篇文章、12 項動作。來源連結在網站頁尾與文章內。
- 休息計時器、BMI 與槓片計算。BMI 使用公斤除以公尺平方，僅供成人參考。槓片計算假設雙側相同且各規格數量足夠。
- 使用 localStorage 儲存課表、每日習慣、訓練及體重。沒有帳戶或跨裝置同步。更換瀏覽器、從本機改成公開網址或清除資料時，紀錄不會跟著移轉。請勿在共用裝置輸入私密資料。
- 以 HTML、CSS、原生 JavaScript 實作。hero.jpg、cards.jpg 為 AI 生成的情境照片。

## 上傳 GitHub 與公開網站

1. 解壓縮，在 [GitHub](https://github.com/new) 登入並建立名為 FormLab 的新儲存庫。確認要公開所有上傳的原始碼與圖片後，選 Public，先不要自動建立 README。
2. 在空白儲存庫點 uploading an existing file。若已有檔案，點 Add file → Upload files。
3. 拖入解壓縮後的所有檔案，讓 index.html 直接位於儲存庫最外層。不要只上傳 ZIP。按 Commit changes。
4. 在儲存庫開啟 Settings → Pages → Build and deployment。Source 選 Deploy from a branch，分支選 main，資料夾選 /(root)，再按 Save。
5. 等待部署完成，在 Pages 按 Visit site。網址通常是 https://你的帳號.github.io/FormLab/ 。用手機或無痕視窗確認首頁、圖片及課表都能使用。繳交時附上儲存庫網址和網站網址。

[GitHub Pages 官方說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

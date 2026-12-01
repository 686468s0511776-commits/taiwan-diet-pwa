# 食光記・台灣外食 AI 飲食紀錄 PWA

專為台灣外食族打造的北歐暖石淺色風 AI 飲食紀錄與熱量管理 PWA，支援 iPhone Safari 全螢幕加入主畫面與電腦版瀏覽。

## 專案結構
- `index.html`：完整 PWA 前端（北歐暖石配色、Tailwind CSS、Chart.js、HEIC 轉檔壓縮、台灣外食 Gemini System Prompt）
- `manifest.json`：PWA 安裝設定（支援 iOS / Android 加入主畫面）
- `sw.js`：基本 Service Worker（快取 App 外殼、跳過 `/api/` 動態請求）
- `api/gemini.js`：Vercel Serverless Proxy（讀取 `GEMINI_API_KEY` 環境變數，避免前端暴露金鑰）
- `vercel.json`：Vercel PWA 標頭設定
- `icons/`：192px 與 512px SVG 圖示

## 部署到 Vercel（3 步驟）
1. 將本資料夾所有檔案推送至你的 GitHub Repository。
2. 至 [Vercel](https://vercel.com/) 匯入該 GitHub 專案（Framework Preset 選 **Other**，無須 build command）。
3. 在 Vercel 專案設定 **Environment Variables** 新增：
   - `GEMINI_API_KEY`：你的 Google AI Studio API Key
   - （選填）`GEMINI_MODEL`：預設為 `gemini-2.5-flash`
4. 部署完成後，在 App「設定」頁勾選 **使用 Vercel 後端代理 (/api/gemini)** 即可免輸入本機 Key 直接使用。

## iPhone 全螢幕安裝
用 iPhone **Safari** 開啟部署後的網址 → 點擊底部「分享」按鈕 → 選擇「加入主畫面」，即可獲得原生 App 般的滿版體驗（含瀏海與底部 Safe Area 適配）。

# 台灣甜點地圖（Add a little sweetness to life）

探索台灣各地特色甜點店的互動口味地圖，提供依縣市與風味篩選、店家詳細資訊、招牌甜點菜單、評論撰寫與按讚、模擬預約、收藏清單及深淺色模式切換。

## 主要功能

- **探索地圖**：依縣市（台北、台中、台南）、風味（咖啡酒香、茶韻抹茶、芋泥果香、香草焦糖）、分類與關鍵字篩選甜點店。
- **店家清單與詳情**：瀏覽各店招牌甜點、營業時間、地址、評分分布與完整菜單。
- **評論互動**：撰寫新評論並對既有評論按讚（有幫助）。
- **收藏清單與預約**：收藏喜愛的店家與甜點、建立與取消模擬訂位紀錄。
- **主題切換與本機儲存**：支援淺色 / 深色模式，所有操作資料儲存於瀏覽器 `localStorage`（鍵名：`taiwan-dessert-map-state-v1`），並可於「更多」頁面重置資料。

## 技術棧

- **前端框架**：React 19（`react`、`react-dom`）
- **開發語言**：TypeScript 7
- **建置工具**：Vite 8
- **樣式框架**：Tailwind CSS v4（`@tailwindcss/vite`）
- **圖示庫**：Lucide React

## 專案目錄結構

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 自動部署至 GitHub Pages
├── design/                   # 設計參考檔與原始 HTML 畫面
├── src/
│   ├── components/           # 共用 UI 元件（Navigation、DessertImage、FlavorIcon）
│   ├── data/                 # 靜態店家、甜點與初始評論資料
│   ├── hooks/                # 狀態管理與 localStorage 持久化（useAppState）
│   ├── views/                # 主要頁面檢視（Explore、FlavorList、ShopDetail、Saved、More）
│   ├── App.tsx
│   ├── index.css             # Tailwind CSS v4 主題與色彩變數
│   ├── main.tsx
│   └── types.ts              # TypeScript 型別定義
├── .env.example              # 環境變數範本（目前純前端版本無需設定）
├── .gitignore                # Git 忽略規則
├── index.html
├── metadata.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

> **資料夾層級提醒**：若本機是由 GitHub 下載解壓縮，可能會有兩層同名資料夾（外層資料夾內再包一層實際專案資料夾）。請在**包含 `package.json` 的那一層資料夾**中執行所有 `npm` 指令；推送到 GitHub 時，也應以此層作為儲存庫（Repository）根目錄，GitHub Actions 才能正確找到 `package.json` 與 `.github/workflows/deploy.yml`。

## 環境需求

- **Node.js**：`^20.19.0 || >=22.12.0`（對應 Vite 8 需求；GitHub Actions 使用 Node 22）
- **npm**：隨 Node.js 內建

## 快速開始

```bash
# 1. 切換至包含 package.json 的專案資料夾
cd Add-a-little-sweetness-to-life-main

# 2. 安裝依賴套件（開發環境）
npm install
# 若已有 package-lock.json 且想進行嚴格一致安裝（例如 CI 環境），可使用：
# npm ci

# 3. 啟動開發伺服器（預設 http://localhost:3000）
npm run dev
```

## 可用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（監聽 `0.0.0.0:3000`） |
| `npm run build` | 先執行 `tsc --noEmit` 型別檢查，再打包正式版本至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 打包結果（預設 `http://localhost:4173`） |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run typecheck` | 同 `npm run lint`，執行 TypeScript 型別檢查 |
| `npm run clean` | 跨平台刪除 `dist/` 資料夾（Windows / macOS / Linux 皆可使用） |

## 工程設定與調整紀錄

### 1. `package.json` 設定與套件安裝

- 更新專案基本資訊：`name` 改為 `add-a-little-sweetness-to-life`，`version` 設為 `1.0.0`，並補充 `description` 與 `engines.node`（`^20.19.0 || >=22.12.0`）。
- 稽核 `src/` 所有匯入項目，確認本專案為純前端靜態 React 應用，未呼叫後端或 Gemini API，因此移除原範本中未使用的依賴以精簡安裝體積與維護成本：
  - 移除 `dependencies`：`@google/genai`、`express`、`dotenv`
  - 移除 `devDependencies`：`@types/express`、`tsx`、`autoprefixer`（Tailwind CSS v4 + `@tailwindcss/vite` 已不需要）、`esbuild`（由 Vite 內部管理）
  - 保留實際使用的套件：`react`、`react-dom`、`lucide-react`、`vite`、`@vitejs/plugin-react`、`tailwindcss`、`@tailwindcss/vite`、`typescript`、`@types/react`、`@types/react-dom`、`@types/node`
  - 若未來需要串接 Gemini API 或建立 Express 後端，再視需求重新安裝即可。
- 強化 `scripts`：
  - `build` 改為 `tsc --noEmit && vite build`，確保打包前先通過型別檢查。
  - 新增 `typecheck` 與指定預覽埠的 `preview`（`4173`）。
  - `clean` 改用 Node.js `fs.rmSync`，避免原 `rm -rf` 指令在 Windows PowerShell/CMD 無法執行。
- 執行 `npm install` 產生 `package-lock.json`（安裝 44 個套件、稽核 51 個套件、0 個漏洞），並驗證：
  - `npm run clean` 正常執行
  - `npm run build` 成功（零警告、零錯誤，產出 `dist/index.html`、`dist/assets/*.css`、`dist/assets/*.js`）
  - `npm run build` 搭配 `VITE_BASE_PATH="/Add-a-little-sweetness-to-life"` 正確產生子路徑資源連結
  - `npm run dev` 可正常啟動並於 `http://localhost:3000/` 回傳 HTTP 200 與頁面內容

### 2. `vite.config.ts` 調整

- 新增動態 `base` 設定，讀取環境變數 `VITE_BASE_PATH`（預設為 `/`並自動補齊結尾斜線），讓同份程式碼可同時支援本機開發、GitHub Pages 子路徑（`/<repo-name>/`）與自訂網域。
- 將原本的 `__dirname` 替換為 `import.meta.dirname`，消除 Vite 8 原生 config loader 的棄用警告。

### 3. `.gitignore` 設計

已重新整理並分區加上註解，避免上傳不必要的資料夾、暫存檔與隱私檔：

- **依賴套件**：`node_modules/`、`.pnp*`、`.yarn/*`（保留 `package-lock.json` 以確保 `npm ci` 可重現安裝）
- **建置與快取**：`dist/`、`dist-ssr/`、`build/`、`coverage/`、`.vite/`、`.cache/`、`.eslintcache`、`*.tsbuildinfo`
- **環境變數與隱私 / 金鑰檔**：`.env`、`.env.*`（保留 `!.env.example`）、`*.local`、`*.pem`、`*.key`、`*.crt`、`*.p12`、`*.pfx`、`secrets/`
- **記錄檔與暫存檔**：`logs/`、`*.log`、`npm-debug.log*`、`*.tmp`、`*.temp`、`*.bak`、`*.swp`、`*.swo`、`*~`
- **作業系統與 IDE 暫存**：`.DS_Store`、`._*`、`Thumbs.db`、`Desktop.ini`、`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/` 等
- **測試報告**：`playwright-report/`、`test-results/`、`.npm/`

### 4. GitHub Actions 自動部署（GitHub Pages）

已建立 [deploy.yml](./.github/workflows/deploy.yml)，採用 GitHub 官方 Actions 部署流程：

- **觸發條件**：推送到 `main` 分支，或透過 Actions 頁面手動執行（`workflow_dispatch`）。
- **最小權限原則**：僅宣告 `contents: read`、`pages: write`、`id-token: write`。
- **防競態設定**：透過 `concurrency`（`group: pages`、`cancel-in-progress: false`）避免部署過程中被中斷。
- **建置與發佈流程**：
  1. `build` 工作：使用 `actions/checkout@v4`、`actions/setup-node@v4`（Node 22 + npm 快取）、`actions/configure-pages@v5` 取得站台子路徑，執行 `npm ci` 與 `npm run build`（自動注入 `VITE_BASE_PATH`），並透過 `actions/upload-pages-artifact@v3` 上傳 `./dist`。
  2. `deploy` 工作：透過 `actions/deploy-pages@v4` 發佈至 `github-pages` 環境並輸出正式網址。

#### 第一次啟用 GitHub Pages 部署步驟

1. 將專案（包含 `package.json`、`package-lock.json`、`.github/workflows/deploy.yml`）推送至 GitHub 儲存庫的 `main` 分支。
2. 前往 GitHub 儲存庫頁面 → **Settings** → **Pages**。
3. 在 **Build and deployment** 的 **Source** 下拉選單選擇 **GitHub Actions**。
4. 切換至 **Actions** 分頁，確認 `Deploy React App to GitHub Pages` 工作執行成功（若推播時尚未切換 Source，可手動點選 **Run workflow** 觸發）。
5. 部署完成後，在 Actions 結果頁面或 Settings → Pages 即可看到上線網址（例如 `https://<username>.github.io/<repo-name>/`）。

> 若本機尚未安裝 Git，可透過 [Git 官網](https://git-scm.com/) 或 GitHub Desktop 安裝後再進行初始化與推送。

## 注意事項

- `.env.example` 中的 `GEMINI_API_KEY` 與 `APP_URL` 為原範本預留欄位，目前純靜態前端版本並未使用，部署到 GitHub Pages 時**不需要**填寫或設定 Secrets。
- 專案內甜點與店家圖片目前引用外部圖片網址，若未來有離線或長期穩定性需求，建議將圖片下載放入 `public/` 或 `src/assets/` 改為本地引用。
- 收藏、評論與預約紀錄均儲存於瀏覽器的 `localStorage`，不會同步至雲端或跨裝置共享。

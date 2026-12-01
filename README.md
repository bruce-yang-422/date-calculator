# 日期計算器｜Date Calculator

[![線上使用](https://img.shields.io/badge/線上使用-date--calculator.stack--base.com-2ea44f?logo=googlechrome&logoColor=white)](https://date-calculator.stack-base.com/)
![Node.js 22](https://img.shields.io/badge/Node.js-22.x-339933?logo=nodedotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/測試-Vitest-6E9F18?logo=vitest&logoColor=white)
![語言](https://img.shields.io/badge/介面語言-8_種-blue)

日期計算器是在瀏覽器中執行的網頁工具，可以計算兩個日期相差幾天，也可以從某一天往前或往後推算日期。日期只在您的裝置上計算，不會上傳。

👉 線上使用：<https://date-calculator.stack-base.com/>

## 專案用途

規劃行程、計算倒數或確認期限時，常要數日曆上的天數，也常遇到「起始日算不算」、「1 月 31 日加一個月是哪天」這類問題。日期計算器會把這些規則寫在畫面上，並說明結果是怎麼算出來的：

- **日期差**：選擇起始日與結束日，就能看到相差的天數、週數、曆法期間，以及兩個日期的先後。預設不計起始日、計入結束日；在「進階規則」中可改為計入首尾兩日。
- **日期推算**：選擇基準日，往前或往後加減天、週、月或年。基準日算第 0 天，隔日才是第 1 天，例如 2026 年 12 月 1 日往後 30 天是 12 月 31 日。
- **月底規則**：按月或年推算時，如果目標月份沒有對應的日期（例如 2 月 30 日），可選擇調整至該月最後一天，或不計算。
- **儲存結果**：可複製結果文字，或下載 1080 × 1080 px 的 PNG 或 JPG 圖卡。
- **多語言**：點選頁首的地球圖示即可切換語言。支援繁體中文、English、Bahasa Indonesia、Tiếng Việt、ภาษาไทย、日本語、한국어及简体中文。

支援範圍為西元 0001 至 9999 年。法定期限、醫療或金融結算請依各自的規則再次確認。

## 開始使用

本專案使用 React、TypeScript 和 Vite 建置。請先安裝 Node.js 22.x（22.12 以上）與 npm，再在專案根目錄執行：

```bash
npm ci
npm run dev
```

然後在瀏覽器開啟終端機顯示的網址。

常用指令：

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動本機開發伺服器 |
| `npm test` | 執行日期運算的單元測試 |
| `npm run test:watch` | 以監看模式執行測試 |
| `npm run build` | 型別檢查並建置正式版，輸出至 `assets/` |

### 部署至 GitHub Pages

正式網站直接使用根目錄的 [index.html](index.html) 與 [assets/](assets/) 內的檔案，因此不需要額外的部署流程：

1. 執行 `npm test` 與 `npm run build`。
2. 將原始碼和重新建置的 `assets/` 一起提交並推送至 GitHub。
3. 第一次部署時，在儲存庫的 **Settings → Pages** 將來源設為 **Deploy from a branch**，選擇 `main` 分支與 `/ (root)` 後儲存。

網站使用自訂網域 `date-calculator.stack-base.com`，設定寫在根目錄的 [CNAME](CNAME) 檔，請勿刪除。DNS 需要有一筆 CNAME 記錄，將 `date-calculator` 指向 `bruce-yang-422.github.io`。

## 取得協助

- 計算規則、演算法與驗收案例請參閱[產品規格](docs/date-calculator-modern-spec.md)。
- 發現問題或想提出建議，請到 [GitHub Issues](https://github.com/bruce-yang-422/date-calculator/issues) 回報，並附上使用的計算模式、重現步驟、預期結果與實際結果。

## 維護與貢獻

本專案由 [Bruce Yang](https://github.com/bruce-yang-422) 維護。歡迎提交 Issue 或 Pull Request；修改日期運算時，請一併在 [tests/unit/date-engine.test.ts](tests/unit/date-engine.test.ts) 補上測試，並確認 `npm test` 與 `npm run build` 都能通過。

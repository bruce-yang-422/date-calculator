# 日期計算器｜Date Calculator

> 版本：1.1｜更新日期：2026-12-01｜語系：繁體中文（臺灣）

現行版本提供日期差、日期推算、八種介面語言、文字複製與 PNG／JPG 圖卡。工作日、官方假日套用、ICS、歷史紀錄、分享連結與 P2 功能列為後續規劃。

## 1. 核心功能與產品定位

| 核心功能 | 輸入 | 輸出 | 介面設計 |
|---|---|---|---|
| 計算日期差 | 起始與結束年月日，皆可設為今天 | 日期相差結果 | 即時運算並顯示方向及計日規則 |
| 推算日期 | 基準年月日、往前／往後、數量、單位 | 推算日期 | 結構化欄位、快捷值與即時結果 |

### 1.1 設計原則

使用者可以快速理解時間距離、推算行動日期，並直接使用計算結果。

- 零學習：所有控制項使用一般人理解的語句，不要求了解日期術語。
- 零等待：合法輸入變動即重新計算，不需按送出。
- 可解釋：結果旁顯示是否包含起始日、假日來源、月底處理。
- 可行動：複製結果、反向推算、加入行事曆、分享可重現的設定。
- Local-first：核心離線運算，不需帳號、API 或雲端 AI。
- 確定性優先：自然語句只能解析成明確參數，最後由日期引擎計算。

## 2. 用途與功能優先級

| 情境 | 使用者真正的問題 | 功能 | 優先級 |
|---|---|---|---|
| 日常生活 | 距離旅行、考試還有幾天？ | 日期差、倒數 | P0 |
| 專案管理 | 交付日前 14 天是哪天？ | 向前推算 | P0 |
| 訂閱與租期 | 一個月後是哪天？ | 月份推算、月底規則 | P0 |
| 紀念日 | 出生至今過了多少天？ | 日期差、曆法期間 | P0 |
| 工作與物流 | 10 個工作天後交付？ | 工作日、地區日曆 | P1 |
| 行程規劃 | 將結果排入行事曆 | ICS 匯出 | P1 |
| 重複使用 | 保存經常使用的計算 | 本機歷史、範本、分享 | P1 |
| 批次作業 | 多筆日期同時推算 | CSV 批次、匯出 | P2 |
| 自然語句 | 今天後 30 天是哪天？ | 可驗證語句解析 | P2 |
| 跨時區 | 台北與紐約的日期時間差？ | 獨立時間模式 | P2 |

P0 = MVP 必備；P1 = 實用增強；P2 = 有需求再開發。法定期限、簽證、醫療用藥、金融結算等需個別規則，不可直接將通用計算結果視為正式期限。

## 3. 資訊架構與頁面配置

```text
日期計算器
├── 首頁（預設：日期差）
│   ├── 模式切換
│   │   ├── 日期差
│   │   ├── 日期推算
│   │   └── 工作日（P1）
│   ├── 任務輸入區
│   │   ├── 日期輸入／日曆
│   │   ├── 今天／明天／快捷天數
│   │   └── 進階規則（預設收合）
│   ├── 即時結果區
│   │   ├── 主結果與方向
│   │   ├── 計算依據
│   │   └── 複製／PNG／JPG／繼續計算／分享（P1）／行事曆（P1）
│   └── 情境範本（P1）
├── 本機歷史（P1）
├── 頁首語言切換（今天採瀏覽器時區）
└── 計算規則與資料來源
```

## 4. 直覺化 UX / UI 規格

### 4.1 日期差：預設畫面線框

```text
┌──────────────────────────────────────┐
│ 日期計算器                   設定 ⚙   │
│ [ 日期差 ] [ 日期推算 ] [ 工作日 ]   │
│                                      │
│ 從哪一天？                           │
│ [ 2026-11-30       日曆 ] [ 今天 ]    │
│                [ 交換日期 ]          │
│ 到哪一天？                           │
│ [ 2027-01-01       日曆 ] [ 今天 ]    │
│ ──────────────────────────────────── │
│               32 天                  │
│           4 週又 4 天                │
│ 結束日期在起始日期之後               │
│ 不計起始日，計入結束日   [更改規則]   │
│ [ 複製結果 ] [ 以結果繼續計算 ]      │
└──────────────────────────────────────┘
```

### 4.2 日期推算

```text
┌──────────────────────────────────────┐
│ [ 日期差 ] [ 日期推算 ] [ 工作日 ]   │
│ 從 [ 2026-11-30 ] [今天]             │
│ [ 往後 | 往前 ] [ 100 ] [ 天 ▾ ]     │
│ 快選：[7] [14] [30] [90] [100]       │
│ ──────────────────────────────────── │
│ 2027 年 3 月 10 日　星期三           │
│ 2026-11-30 往後 100 天               │
│ [ 複製日期 ] [ 以結果繼續計算 ]      │
└──────────────────────────────────────┘
```

### 4.3 互動契約

| 元件 | 行為 |
|---|---|
| 預設日期 | 起始為使用者時區的今天；結束為今天加 7 天；推算預設往後 30 天（本規格選定） |
| 日期欄 | 支援鍵盤輸入、原生或無障礙日曆、ISO 格式貼上；不猜測 03/04 等歧義格式 |
| 今天 | 更新指定欄位，不重置其他欄位；跨午夜後再按時取新日期 |
| 交換 | 互換日期，方向與數值同步更新 |
| 數量 | 非負整數；方向由往前／往後控制，0 合法 |
| 即時運算 | 完整且合法才更新；輸入中不跳焦、不自動修正；舊結果清楚標記為失效 |
| 錯誤 | 欄位下顯示具體原因，例如「2026 年 2 月沒有 29 日」；不只靠紅色 |
| 進階規則 | 預設收合；摘要始終可見；改規則後即時計算 |
| 複製 | 複製純文字結果，顯示成功或失敗；不自動存取剪貼簿 |
| 響應式 | 手機單欄；桌面可採輸入與結果雙欄；320px 不橫向捲動 |
| 無障礙 | 明確 label、鍵盤操作、可見焦點、aria-live=polite（避免每次按鍵朗讀）、目標 WCAG 2.2 AA |

視覺建議：背景 #F8FAFC、文字 #0F172A、主色 #047857；正文 16px，主要結果 40–48px，觸控區至少 44×44 CSS px；實際對比需驗證。日期採等寬數字，深色模式使用語意色彩 token。不得只靠顏色傳達過去／未來。

### 4.4 手機與語言

- 手機版縮減頁首、表單和結果區的留白。日期欄與「今天」並排，日期差的交換按鈕與計日選項共列。結果區的四個動作採緊湊尺寸，空間不足時換行，狀態提示顯示在按鈕下方。
- 頁首以地球圖示開啟自訂語言選單，受可用視窗寬度限制。支援繁體中文、English、Bahasa Indonesia、Tiếng Việt、ภาษาไทย、日本語、한국어及简体中文。優先採已儲存的選擇，其次採瀏覽器偏好，最後使用繁體中文。
- 介面、錯誤提示、日期與期間格式、複製文字及圖卡隨語言切換。日期以公曆顯示，原生日期欄的日曆介面由瀏覽器控制。

### 4.5 使用流程

```mermaid
flowchart TD
    A[開啟工具] --> B[預設日期差與有效結果]
    B --> C{選擇任務}
    C -->|日期差| D[選兩個日期]
    C -->|日期推算| E[選基準日、方向、數量與單位]
    C -->|工作日| F[選日期與日曆規則]
    D --> G{輸入是否合法}
    E --> G
    F --> G
    G -->|否| H[欄位提示、停用結果操作]
    H --> G
    G -->|是| I[日期引擎即時計算]
    I --> J[顯示結果與規則]
    J --> K{下一步}
    K -->|修改| C
    K -->|複製或匯出| L[執行使用者指定操作]
    K -->|繼續計算| M[帶入結果日期]
    M --> E
```

## 5. 日期領域模型與語義契約

核心採 ISO 8601 西曆日期（proleptic Gregorian），支援 0001-01-01 至 9999-12-31。日期是年月日，不是 Unix timestamp。使用 `Temporal.PlainDate` 或經測試的相容 polyfill。只有「今天」需要 IANA 時區；已輸入的純日期不因時區而變動。日期時間、DST 與小時差放在獨立 P2 模組。

| 規則 | 預設定義 |
|---|---|
| 日期差 | 有向差值；UI 顯示絕對天數及先後方向 |
| 含首尾 | 額外選項，計入兩個端點；同一天為 1 天 |
| 相差週數 | 整週加剩餘天數，不將月份當作固定 30 天 |
| 年月日差 | 從較早日開始以曆法運算；獨立顯示方向 |
| 推算 1 天 | 基準日是第 0 天，隔日為第 1 天 |
| 月底 | 目標月份無對應日，預設截至月底（constrain）並提示 |
| 月底進階 | 可選 reject；不合法時不產生結果 |
| 工作日 | 預設不含基準日；日曆決定休假與補班，週末僅是 fallback |
| 0 工作天 | 回傳基準日，不自動移到工作日 |

## 6. 演算法（LaTeX 與實作）

### 6.1 閏年與每月天數

$$
L(y)=\begin{cases}1,&400\mid y\ \lor\ (4\mid y\ \land\ 100\nmid y)\\0,&\text{otherwise}\end{cases}
$$

$$
D(y,m)=\begin{cases}28+L(y),&m=2\\30,&m\in\{4,6,9,11\}\\31,&\text{otherwise}\end{cases}
$$

驗證 $1\le m\le12$ 與 $1\le d\le D(y,m)$，年月日必須為整數。

### 6.2 日期序數與日期差

令 $N(y,m,d)$ 為從西元 1 年 1 月 1 日開始的零基序數：

$$
N=365(y-1)+\left\lfloor\frac{y-1}{4}\right\rfloor-\left\lfloor\frac{y-1}{100}\right\rfloor+\left\lfloor\frac{y-1}{400}\right\rfloor+\sum_{i=1}^{m-1}D(y,i)+(d-1)
$$

$$\Delta=N(B)-N(A),\qquad C_{\mathrm{inclusive}}=|\Delta|+1$$

$$q=\left\lfloor\frac{|\Delta|}{7}\right\rfloor,\qquad r=|\Delta|\bmod7$$

正負號代表日期方向；含首尾模式只回傳非負計數，方向另外保留。日期差時間與空間複雜度均為 $O(1)$（月份最多 12 個）。不以當地午夜毫秒差除以 86,400,000，避免 DST 偏差。

### 6.3 日期推算

天與週：

$$N(R)=N(A)+s\cdot k\cdot u,\qquad s\in\{-1,1\},\quad u\in\{1,7\}$$

月與年：先算零基月份索引，使用 floor 與非負餘數。

$$t=12(y-1)+(m-1)+s\cdot k\cdot v,\quad v\in\{1,12\}$$

$$y'=\lfloor t/12\rfloor+1,\qquad m'=(t\bmod12)+1,\qquad d'=\min(d,D(y',m'))$$

例：2025-01-31 + 1 個月 = 2025-02-28。月運算不是可逆操作，2 月 28 日減一個月為 1 月 28 日；直接加兩個月與連續加一個月兩次可能不同，不應暗中保留原始日期。

### 6.4 工作日（P1）

設 $W(d)$ 為日曆是否將某日列為工作日（1 或 0）。官方例外日期優先於週末預設。

$$B(A,B)=\sum_{i=N(A)+1}^{N(B)}W(N^{-1}(i)),\qquad A\le B$$

反向日期差定義為 $B(A,B)=-B(B,A)$。工作日推算則從基準日起按方向逐日移動，只在目的日期為工作日時計數；這與反向日期差的端點語義不同，不能假設兩者互為反函數。

```mermaid
flowchart TD
    A[輸入基準日、方向、工作天數] --> B{數量為零}
    B -->|是| Z[回傳基準日]
    B -->|否| C[日期移動一天]
    C --> D{在日曆覆蓋範圍內}
    D -->|否| X[停止並提示資料不足]
    D -->|是| E{該日為工作日}
    E -->|否| C
    E -->|是| F[剩餘天數減一]
    F --> G{剩餘為零}
    G -->|否| C
    G -->|是| H[回傳結果日期]
```

逐日掃描 $O(h)$，$h$ 為實際經過的日曆日；P1 限制最多 100,000 次掃描，超限提示。大量資料可用逐年工作日 prefix sum 與二分搜尋，建表 $O(n)$、區間查詢 $O(1)$、定位 $O(\log n)$。

## 7. 技術架構與技術選型

| 層級 | 建議 | 理由 |
|---|---|---|
| UI | React + TypeScript + Vite | 靜態部署、型別安全；亦可替換為其他框架 |
| 日期引擎 | @js-temporal/polyfill | 純日期模型；原生 Temporal 支援仍需依目標瀏覽器驗證 |
| CSS | CSS variables + CSS modules | 低依賴、易維護 |
| 狀態 | React state / reducer | 三種模式不需全域大型狀態庫 |
| 儲存 | localStorage（選項）、IndexedDB（P1 歷史） | 本機優先，失敗不阻斷核心 |
| 離線 | Service Worker + Web App Manifest（P1） | 初次成功載入後離線使用 |
| 測試 | Vitest、fast-check、Playwright、axe-core | 單元、性質、端到端、無障礙 |
| 部署 | GitHub Pages，從分支根目錄直接發布 | 無須伺服器或資料庫即可完成 MVP |

依賴版本由 lockfile 鎖定。本機執行 `npm ci`、`npm test`、`npm run build`，將更新的 `assets/app.js` 與 `assets/app.css` 一併提交。GitHub Pages 的發布來源為 `main` 的 `/ (root)`，由根目錄的 `index.html` 載入相對路徑資源。

```mermaid
flowchart LR
    U[使用者] --> UI[響應式 UI]
    UI --> S[表單狀態與驗證]
    S --> C[純函數日期引擎]
    C --> T[Temporal adapter]
    C --> H[工作日曆 adapter P1]
    H --> J[版本化日曆 JSON]
    C --> R[結果格式化]
    R --> UI
    UI --> L[本機儲存 P1]
    UI --> E[複製 / ICS / 分享]
    SW[Service Worker P1] --> J
    SW --> UI
```

### 7.1 專案目錄

```text
date-calculator/
├── index.html
├── .nojekyll
├── assets/        # 正式 JS、CSS 與 SVG 標誌母檔
├── src/
│   ├── app/
│   ├── components/
│   ├── domain/
│   ├── features/  # 日期差、日期推算
│   ├── i18n/
│   ├── styles/
│   └── utils/
├── tests/unit/
├── data/raw/tw/   # 原始日曆資料，供後續功能使用
├── docs/
├── package.json
└── README.md
```

依賴方向：UI → domain；adapters 實作 domain 所需介面；domain 不得依賴 DOM、React、localStorage 或網路。

## 8. TypeScript 核心介面與參考實作

以下為可移植的核心參考程式，不是完整可部署專案。UI 應捕捉例外並轉換為本地化錯誤訊息。

```ts
import { Temporal } from '@js-temporal/polyfill';

type Unit = 'days' | 'weeks' | 'months' | 'years';
type Direction = 1 | -1;
type Overflow = 'constrain' | 'reject';
const MIN = Temporal.PlainDate.from('0001-01-01');
const MAX = Temporal.PlainDate.from('9999-12-31');

function bounded(d: Temporal.PlainDate): Temporal.PlainDate {
  if (Temporal.PlainDate.compare(d, MIN) < 0 ||
      Temporal.PlainDate.compare(d, MAX) > 0) throw new RangeError('DATE_RANGE');
  return d;
}
export function parseDate(value: string): Temporal.PlainDate {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('DATE_FORMAT');
  return bounded(Temporal.PlainDate.from(value, { overflow: 'reject' }));
}
export function today(timeZone: string): string {
  return bounded(Temporal.Now.plainDateISO(timeZone)).toString();
}
export function diff(start: string, end: string, inclusive = false) {
  const a = parseDate(start), b = parseDate(end);
  const signedDays = a.until(b, { largestUnit: 'day' }).days;
  const elapsedDays = Math.abs(signedDays);
  const direction = Math.sign(signedDays);
  const [lo, hi] = signedDays < 0 ? [b, a] : [a, b];
  const period = lo.until(hi, { largestUnit: 'year' });
  const count = elapsedDays + Number(inclusive);
  return { signedDays, elapsedDays, direction, count,
    weeks: Math.floor(count / 7), remainderDays: count % 7,
    calendarPeriod: { years: period.years, months: period.months, days: period.days } };
}
export function offset(start: string, direction: Direction, amount: number,
  unit: Unit, overflow: Overflow = 'constrain') {
  if (!Number.isSafeInteger(amount) || amount < 0 || amount > 3652058)
    throw new RangeError('AMOUNT_RANGE');
  if (direction !== 1 && direction !== -1) throw new Error('DIRECTION');
  if (!['days','weeks','months','years'].includes(unit)) throw new Error('UNIT');
  if (!['constrain','reject'].includes(overflow)) throw new Error('OVERFLOW');
  const a = parseDate(start);
  const b = bounded(a.add({ [unit]: direction * amount }, { overflow }));
  return { date: b.toString(), weekday: b.dayOfWeek,
    adjusted: (unit === 'months' || unit === 'years') && a.day !== b.day };
}

export interface WorkCalendar {
  id: string;
  version: string;
  isWorkday(date: Temporal.PlainDate): boolean; // throw when coverage unknown
}
export function offsetWorkdays(start: string, direction: Direction,
  amount: number, calendar: WorkCalendar) {
  if (!Number.isSafeInteger(amount) || amount < 0 || amount > 100000)
    throw new RangeError('AMOUNT_RANGE');
  if (direction !== 1 && direction !== -1) throw new Error('DIRECTION');
  let date = parseDate(start), remaining = amount, steps = 0;
  while (remaining > 0) {
    if (++steps > 100000) throw new RangeError('SCAN_LIMIT');
    date = bounded(date.add({ days: direction }));
    if (calendar.isWorkday(date)) remaining--;
  }
  return { date: date.toString(), calendarId: calendar.id, version: calendar.version };
}
```

注意：`calendarPeriod` 表示實際經過的曆法期間，不受含首尾模式影響；UI 必須標示。含首尾的週數與剩餘天數則依 `count`。使用 `Intl.DateTimeFormat` 格式化時，不得將純日期不加控制地轉為當地午夜 timestamp；可直接以 PlainDate 的 `toLocaleString` 或年月日欄位格式化。星期一至日為 ISO 1–7。

### 8.1 資料契約

```ts
type CalculationRequest =
  | { schemaVersion: 1; mode: 'diff'; start: string; end: string; inclusive: boolean }
  | { schemaVersion: 1; mode: 'offset'; start: string; direction: 1 | -1;
      amount: number; unit: 'days' | 'weeks' | 'months' | 'years'; overflow: 'constrain' | 'reject' }
  | { schemaVersion: 1; mode: 'business-offset'; start: string; direction: 1 | -1;
      amount: number; calendarId: string; calendarVersion: string };
type CalculationError = { code: 'DATE_FORMAT' | 'DATE_INVALID' | 'DATE_RANGE' |
  'AMOUNT_RANGE' | 'CALENDAR_COVERAGE' | 'SCAN_LIMIT' | 'INVALID_REQUEST'; field?: string };
```

分享連結使用版本化 query string 或 fragment，日期與規則以固定參數儲存，不以相對「今天」儲存，避免日後開啟結果改變。分享前提示日期可能涉及私人資訊；不得自動將輸入寫入 analytics 或網路日誌。讀入時使用 allowlist 與 schema 驗證，不可執行任意字串。

## 9. 工作日曆、匯出與現代擴充

### 9.0 結果圖卡（已實作）

- 兩種計算模式都能下載 **1080 × 1080 px（1:1）** 的 PNG 或 JPG。圖卡在瀏覽器本機產生，採暖白底、深綠結果區及獨立的計算依據區。
- 日期差以天數為主標、週數為副標，並列起訖日期、方向與計日方式。日期推算以日期為主標、星期為副標，並列基準日、推算條件及適用的月底調整提示。
- 傳入圖卡的資料由主標、副標與明細行組成。複製時才用實際換行字元串接，避免圖卡將換行標記當成可見文字，或把完整結果縮成同一行。
- 檔名採 `date-calculator_<計算類型>_<短識別碼>.<副檔名>`。類型為 `diff` 或 `offset`，每次下載產生獨立的 12 位十六進位識別碼。

### 9.1 工作日曆資料（P1）

```json
{
  "id": "TW-GOV-DEMO",
  "version": "demo-1",
  "coverageStart": "2025-01-01",
  "coverageEnd": "2025-12-31",
  "weekend": [6, 7],
  "overrides": {"2025-01-01": false},
  "source": "https://data.gov.tw/dataset/123662"
}
```

上例只是資料結構示意，不可用作完整官方日曆。正式匯入需比對每一日、處理補班與修訂、保留來源及發布日期、雜湊與版本。官方政府行政機關日曆不等於所有民間企業、學校或特殊機關的工時制度。提供「僅排除週六日」與「臺灣政府機關日曆」兩個清楚區分的選項；超出資料覆蓋範圍不可默默改用週末規則。

### 9.2 行事曆（P1）

下載 `.ics`，使用 RFC 5545 的全日事件 `DTSTART;VALUE=DATE`，`DTEND;VALUE=DATE` 為不包含的下一天；帶入 UID、UTC DTSTAMP、SUMMARY、VERSION、PRODID，使用 CRLF 與必要文字跳脫、75 octet 折行。先預覽事件標題與日期，使用者主動匯入，不宣稱已寫入外部行事曆。若結果為 9999-12-31，因下一日超出四位數年份範圍，停用該匯出。通知或跨裝置同步不屬於單純 ICS 保證功能。

### 9.3 自然語句（P2）

先以規則解析常用句型，不需大型語言模型：

- 「今天後 30 天」→ offset / today / +1 / 30 / days。
- 「距離 2027-01-01」→ diff / today / 2027-01-01。
- 「下個月」與「三個工作天內」若無明確端點規則，展示參數供確認。

語句解析層不得自行運算日期；產生結構化 request 後，顯示可修改欄位並使用同一核心。若未來導入 AI，不自動上傳敏感日期，須明確揭露資料傳輸與取得同意。

## 10. 安全、隱私與效能

- MVP 不要求註冊、地理定位、追蹤 Cookie 或後端資料庫；時區取瀏覽器設定或使用者選擇。
- 本機歷史預設關閉（生日等日期可能敏感），提供清除功能；私密模式或儲存失敗時仍能計算。
- 禁用任意 HTML 注入、eval；驗證 URL、CSV 與日曆資料。CSV 匯出若含使用者文字，防公式注入。
- 離線快取需版本化；日曆版本變動不覆寫已保存結果的計算依據；更新失敗顯示舊版本與覆蓋區間。
- 以中階手機與指定測試環境量測：核心日期運算 p95 < 10ms、輸入至結果 p95 < 100ms；大量工作日計算可放 Web Worker。
- 效能目標（非實測）：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1，以第 75 百分位的實際使用資料評估；上線前採固定環境測試，之後才有現場指標。

## 11. 測試與驗收

### 11.1 必測案例

| ID | 輸入 | 預期 |
|---|---|---|
| T01 | 2026-11-30 → 2027-01-01 | 32 天 |
| T02 | 上例含首尾 | 33 天 |
| T03 | T01 反向 | -32；UI 顯示 32 天、較早 |
| T04 | 同日 | 0；含首尾為 1 |
| T05 | 2026-11-30 + 100 天 | 2027-03-10，星期三 |
| T06 | 2024-02-28 + 1 天 | 2024-02-29 |
| T07 | 2025-02-29 | 拒絕 |
| T08 | 1900-02-29 / 2000-02-29 | 前者拒絕、後者合法 |
| T09 | 2025-01-31 + 1 月 | 2025-02-28，月底調整 |
| T10 | T09，reject | 拒絕 |
| T11 | 2024-02-29 + 1 年 | 2025-02-28 |
| T12 | 2025-01-01 - 1 天 | 2024-12-31 |
| T13 | 紐約 2025-03-08 → 03-10 | 2 日，不受 DST 影響 |
| T14 | 9999-12-31 + 1 天 | 超界錯誤 |
| T15 | 2025-01-03（週五）+ 1 工作日，僅排週末 | 2025-01-06 |
| T16 | 2025-01-06 - 1 工作日，僅排週末 | 2025-01-03 |
| T17 | 週六 + 0 工作日 | 原週六 |
| T18 | 工作日曆缺少年度資料 | 提示缺資料，不輸出猜測 |
| T19 | 2025-01-31 + 2 月 | 2025-03-31 |
| T20 | 無效、空白、小數、極大數量 | 不顯示新結果、清楚提示 |
| T21 | UTC 2025-12-31 16:30 時，同時取台北及 UTC 今天 | 台北 2026-01-01；UTC 2025-12-31 |
| T22 | 模擬週六補班覆寫為 true，週五 +1 工作日 | 該週六 |
| T23 | ICS 單日事件 2027-01-01 | DTSTART=20270101；DTEND=20270102 |

### 11.2 性質測試

對任意合法日期 $A,B$ 與不超出支援範圍的整數 $k$：

$$\Delta(A,B)=-\Delta(B,A),\qquad \Delta(A,A)=0$$
$$\Delta(A,\operatorname{addDays}(A,k))=k$$
$$\operatorname{addDays}(\operatorname{addDays}(A,k),-k)=A$$

不將天數可逆性套用到月份及年份。使用固定 clock 測試今天與跨午夜；跨瀏覽器、不同時區、不同螢幕尺寸均驗證。核心分支須覆蓋所有規則與錯誤，不以整體覆蓋率取代案例驗證。

### 11.3 圖卡與語言驗收

- [ ] 以繁體中文、英文及日文分別下載日期差與日期推算的 PNG／JPG，確認尺寸為 1080 × 1080 px，主標、副標與明細分區顯示。
- [ ] 圖卡與剪貼簿文字都不得出現可見的換行跳脫符號。英文與日文日期差應各自顯示主天數、週數及計算依據。
- [ ] 同一結果連續下載兩次，確認檔名包含品牌、類型及不同識別碼，且副檔名對應實際格式。
- [ ] 以鍵盤開啟語言選單、選擇語言並使用 Escape 關閉。重新載入後應保留所選語言。
- [ ] 以 320 px 寬度檢查表單、語言選單與結果按鈕，確認無水平溢出，並實測手機下載。

### 11.4 UX 驗收清單

- [ ] 初次開啟即有可理解的有效結果，無教學遮罩。
- [ ] 使用者無需知道日期格式標準即可完成一般日期差與推算。
- [ ] 以至少 5 位首次使用者進行任務測試，目標 90% 以上任務成功率、基本操作中位時間 ≤ 15 秒；樣本小時僅作初步驗證。
- [ ] 手機、鍵盤、螢幕閱讀器可完成核心任務。
- [ ] 任何無效輸入不會造成看似有效但錯誤的結果。
- [ ] 月底、含首尾、工作日來源與版本可查閱。
- [ ] 斷網時，已載入核心功能不受影響；P1 安裝後重新啟動的離線能力另外測試。
- [ ] 分享、複製、ICS 等操作失敗時有替代方案及提示。

## 12. 開發順序與完成定義

| 階段 | 工作 | 完成定義 |
|---|---|---|
| 1 | 初始化 TypeScript、建立日期模型、引擎 | T01–T14、T19–T21 通過 |
| 2 | 日期差與推算 UI、格式化、複製 | 手機與桌面可操作、無效輸入處理完成 |
| 3 | 無障礙、性質測試、部署 | P0 驗收通過，可公開提供靜態網站 |
| 4 | 日曆資料、工作日、ICS、本機歷史 | P1 對應測試及資料來源驗證通過 |
| 5 | 離線、分享、批次、語句解析 | 按實際使用需求逐一交付，不阻礙 MVP |

現行專案已提供 `npm test` 與 `npm run build`。端對端、性質測試、跨瀏覽器與無障礙稽核列為後續驗收，部署流程見 [README](../README.md)。

## 13. 外部規格與參考來源

- MDN Temporal.PlainDate：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate
- MDN PlainDate.add（月底 overflow 規則）：https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add
- RFC 5545（iCalendar）：https://www.rfc-editor.org/rfc/rfc5545.html
- 臺灣政府行政機關辦公日曆表：https://data.gov.tw/dataset/123662
- 行政院人事行政總處辦公日曆：https://www.dgpa.gov.tw/informationlist?uid=30
- WCAG 2.2 設計目標：https://www.w3.org/TR/WCAG22/

前三項外部技術與官方日曆來源已查詢相關公開資料。WCAG 2.2 為設計目標，尚未執行正式符合性稽核。

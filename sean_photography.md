# 網站需求規格書（PRD）
**專案名稱**：Sean Photography | 太海 個人攝影作品集網站  
**專案代號**：`sun-of-beach-photography`  
**線上網址**：`https://seanmendes9066.github.io/sun-of-beach-photography/`  
**聯絡與社群**：Instagram (`@sun_of_orange`) / Email (`seankuan9066@gmail.com`)  
**文檔版本**：v1.0（2026年12月）

---

## 一、 專案背景與核心定位

### 1.1 專案緣起與品牌故事
本網站為攝影師 Sean（太海）之個人線上作品集與視覺策展空間。創作核心源自大學時期友人贈予的一台二手無自動對焦（Manual Focus）單眼相機——一顆真正的「Legacy」鏡頭。因為沒有自動對焦的便利，每一次快門都必須透過手動對焦慢下來觀察與凝視，賦予每張影像無可取代的溫度與故事性。

### 1.2 核心目標與受眾
* **核心目標**：打造兼具「日式水墨書法底蘊」與「西方藝廊編輯排版（Editorial）」的極簡攝影作品集，讓訪客能流暢、沉浸地瀏覽不同主題的攝影作品。
* **目標受眾**：
  * 透過 Instagram（`@sun_of_orange`）與即時通訊軟體連結導流而來的手機端訪客。
  * 尋找攝影合作、視覺風格參考的潛在客戶與同好（桌面端訪客）。

### 1.3 品牌關鍵字
* **主視覺標語**：`FREEZE THE LIGHT` / `CHASING THE SHADOW`
* **核心調性**：Resonant（共鳴）、Intentional（有意識的）、Intimate（親密的）、Silent（靜謐）、Observant（敏銳觀察）、Eternal（永恆）。

---

## 二、 技術方案與效能架構

### 2.1 技術棧選型（Tech Stack）
採用輕量化、零後端依賴的純靜態前端架構，確保在 GitHub Pages 上具備極高的載入速度與穩定性：
* **結構與樣式**：HTML5 語意化標籤 + CSS3（CSS Variables、Flexbox、Multi-column Masonry 瀑布流佈局）。
* **動態與滾動引擎**：
  * **Lenis (`v1.0.42`)**：提供絲滑慣性滾動（Smooth Scroll）體驗，並與 GSAP 時間軸同步。
  * **GSAP (`v3.12.5`) + ScrollTrigger**：驅動首頁進場動畫與「About Me」區塊的滾動文字漸現效果。
* **字體系統（Google Fonts）**：
  * 英文大標：`Cormorant Garamond`（古典高對比襯線體）
  * 內文與導覽：`Crimson Pro`（優雅閱讀襯線體）
  * 中文輔助：`Noto Serif TC`（思源宋體）
* **託管與部署**：GitHub Pages 靜態託管，搭配資源版本號控制（`?v=19` / `?v=20`）管理瀏覽器快取。

### 2.2 前端效能優化方案
針對攝影網站大量圖片載入容易造成的滑動卡頓，實施以下技術優化：
1. **分頁懶載入（Pagination + Native Lazy Loading）**：
   * 單次僅渲染 15 張作品（`itemsPerPage = 15`），搭配原生 `loading="lazy"` 與 `LOAD MORE` 按鈕，避免一次性請求過多圖片阻塞主執行緒。
2. **GPU 合成層動畫優化**：
   * 移除高耗能的 `radial-gradient` 遮罩與逐字 `filter: blur()` 渲染，改用純 GPU 加速的 `transform (translateY)` 與 `opacity` 過渡，並在動畫結束後執行 `clearProps: "transform"` 釋放記憶體。
3. **防抖重算機制（Debounced ResizeObserver）**：
   * 針對 `document.body` 高度變化加入 `250ms` 防抖延遲再觸發 `ScrollTrigger.refresh()`，消除圖片非同步載入時的畫面頓挫感。
4. **智慧容錯與副檔名自動重試**：
   * 圖片載入失敗時自動切換 `.jpg` 與 `.JPG` 副檔名重試；若確認檔案不存在則自動移除卡片並標記 `failed: true`，確保 Lightbox 燈箱切換時自動跳過無效索引。

---

## 三、 多級資訊架構（Information Architecture）

網站採用單頁式動態視圖切換（SPA-like View Switching）架構，無需重新整理頁面即可在「策展首頁」與「分類藝廊」間無縫切換：

```text
Sean Photography | 太海 (根目錄 /)
├── 1. 頂部全域導覽列 (Sticky Header)
│   ├── 品牌識別 Logo (點擊重置回首頁精選視圖)
│   └── 分類導覽選單 (Navigation)
│       ├── All Works (首頁：雙欄編輯大標 + 精選 6 張作品)
│       ├── People (人物攝影分類庫：隱藏首頁大標，首屏直接展示第一排作品)
│       ├── Things (靜物/生活細節分類庫)
│       ├── Place (風景/街拍空間分類庫)
│       └── About Me (平滑錨點滾動至底部個人故事區)
│
├── 2. 策展主視覺區 (#frontpage - 僅於 All Works 顯示)
│   ├── 區塊 A：FREEZE THE LIGHT + 代表作 (people 1)
│   └── 區塊 B：CHASING THE SHADOW + 代表作 (place 1，反向交錯排版)
│
├── 3. 拍立得瀑布流畫廊 (#gallery-section)
│   ├── 桌面端：3 欄式瀑布流 (最大容器寬度 1440px，間距 24px)
│   ├── 手機端：2 欄式瀑布流 (間距 15px)
│   └── 分頁控制：每批 15 張，底部提供 LOAD MORE 擴展按鈕
│
├── 4. 燈箱檢視器 (Lightbox Modal - 全域覆蓋層)
│   ├── 高解析無濾鏡原圖展示 (最大視窗佔比 90vh)
│   └── 互動控制：左右切換按鈕、鍵盤方向鍵 (← / →)、ESC 與點擊背景關閉
│
├── 5. 關於我與聯絡資訊 (#about)
│   ├── 個人肖像照 (people 22)
│   ├── 品牌故事文案 (滾動逐字浮現特效)
│   └── 外部連結：Instagram (@sun_of_orange) / Email 直連
│
└── 6. 懸浮快捷導覽 (Floating Action Button & Side Menu)
    └── 向下滾動超過 200px 自動浮現右下角膠囊按鈕，點擊展開側邊抽屜選單
```

---

## 四、 視覺與設計稿規範

### 4.1 色彩系統（Color Palette）
整體視覺定調為「溫潤宣紙與暗房相紙質感」，降低純白螢幕帶來的視覺疲勞：
* **主背景色（溫潤米黃紙質色）**：`#F5F0E1`
* **次背景色（About 區塊淺米白）**：`#FDFAF0`
* **拍立得相框白邊**：`#FFFFFF`（搭配柔和陰影 `0 4px 10px rgba(0,0,0,0.08)`）
* **主文字與線條墨色**：`#111111`
* **輔助說明灰**：`#888888`
* **品牌識別點綴色（Favicon 日海印記）**：暖橘紅漸層 `#E85A2A`

### 4.2 品牌識別與社群資產設計稿規格
| 資產名稱 | 檔案名稱與路徑 | 尺寸與比例 | 設計與技術處理規範 |
| :--- | :--- | :--- | :--- |
| **網站 Favicon** | `./favicon.png` | `1:1` 圓角正方形 | 橘紅漸層底色搭配白色手繪筆觸「日、浪、葉」太極意象圖騰。 |
| **頂部主標題 Logo** | `./logo-header.jpg` | 寬幅橫式（高度設 `115px`） | 純手寫「太海」書法字體 + `SEAN PHOTOGRAPHY` 襯線副標。CSS 套用 `mix-blend-mode: multiply` 與 `brightness(1.08)` 完美融入 `#F5F0E1` 背景。 |
| **IG / 社群預覽圖** | `./og-image-v2.jpg` | `1200 x 630 px` (`1.91:1`) | 左側配置「太海」書法標誌與網站簡介，右側配置拍立得拼貼攝影作品，供 Instagram、LINE、Facebook 分享連結時顯示。 |

### 4.3 響應式斷點與首屏視野設計（Responsive Design）
* **桌面端（`> 768px`）**：
  * Header 採用緊湊高度設計（Logo 高度 `115px`），畫廊最大寬度限制為 `1440px`。
  * **首屏構圖保證**：當訪客點擊 `PEOPLE`、`THINGS` 或 `PLACE` 時，首頁大標收起，無需向下滑動即可在第一眼完整看見第一排 3 張拍立得作品。
* **手機端（`<= 768px`）**：
  * Logo 自動縮放至 `75px`，瀑布流轉為 2 欄佈局，拍立得白邊收窄為 `6px 6px 20px 6px` 以最大化照片顯示面積。
  * 「About Me」文字動畫在手機端預設為直接顯示（關閉逐字位移），確保行動裝置閱讀流暢度。

---

## 五、 網站驗收標準（Acceptance Criteria）

網站上線前與每次版本更新後，須逐項通過以下檢核標準：

### 5.1 視覺與設計還原度
- [ ] **Logo 融合度**：頂部「太海」書法 Logo 邊緣清晰無鋸齒，且背景與網頁底色 `#F5F0E1` 完全融合，無色差方塊。
- [ ] **首屏構圖檢查**：在 `1920x1080` 與 `1440x900` 桌面解析度下，點擊任意作品分類分頁時，第一排三張拍立得卡片（含底部白邊）皆完整顯示於首屏視野內。
- [ ] **社群分享預覽**：將網址貼入 LINE 聊天室或 Meta Sharing Debugger 測試，能正確顯示 `og-image-v2.jpg` 預覽圖與 `Sean Photography | 太海` 標題。

### 5.2 功能與互動完整性
- [ ] **分類篩選與重置**：點擊 `People`、`Things`、`Place` 能正確切換對應資料夾照片並自動回到頁面頂部；點擊頂部「太海」Logo 或 `All Works` 能恢復首頁雙大標與精選模式。
- [ ] **分頁載入機制**：當分類照片超過 15 張時，底部正確顯示 `LOAD MORE` 按鈕；點擊後原地載入下一批照片，且不發生頁面跳回頂部的異常。
- [ ] **燈箱（Lightbox）瀏覽**：點擊任意照片可開啟全螢幕檢視；支援點擊左右箭頭、鍵盤左右方向鍵切換上一張/下一張，且自動跳過不存在的編號；按 `ESC` 或點擊黑底區域可正常關閉並恢復背景滾動。
- [ ] **懸浮選單（FAB）**：向下捲動超過 `200px` 後，右下角黑色膠囊 `MENU` 按鈕平滑浮現，點擊可正常開啟側邊抽屜選單並進行分類導覽。

### 5.3 效能與跨裝置相容性
- [ ] **滾動流暢度**：快速上下滑動瀑布流畫廊與 `About Me` 區塊時，無明顯掉幀（FPS 穩定）或畫面閃爍現象。
- [ ] **跨裝置自適應**：在 iOS Safari 與 Android Chrome 手機瀏覽器開啟時，無水平捲軸溢出（Horizontal Overflow），所有圖片與按鈕皆在螢幕安全範圍內。
```

這份需求文檔已經為你整理完成。如果你後續計畫新增功能（例如：改成 `photos.json` 資料庫管理、為燈箱加入拍攝參數 EXIF 資訊，或增加作品集分類），我們都可以直接基於這份規格書往下迭代。
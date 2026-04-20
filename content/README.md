# Projects CMS — 使用說明

所有 `/projects/:slug` 詳情頁的內容都是從這個資料夾讀出來的
**Markdown 檔**。新增、編輯、刪除一個專案只需要處理
`content/projects/*.md` 一個檔案，不需要改任何程式。

---

## 新增一個專案

1. 在 `content/projects/` 底下新增一個檔案，例如：

   ```
   content/projects/my-new-case.md
   ```

   檔名 = slug = 網址（`/projects/my-new-case`）。

2. 用下面的模板填入 frontmatter + 正文：

   ```md
   ---
   title: 專案標題（會顯示在 { ... } 內，比如「Mobile app」）
   slug: my-new-case
   date: 2026-04-20
   order: 5                      # 數字越小排越前面；沒填就按 date 新→舊
   kind: Web design
   services: Web design & Web development   # Meta: Services
   category: Portfolio website              # Meta: Category
   client: Client Name                       # Meta: Client + 頁面大標
   website: https://example.com              # Visit website 按鈕連結
   cover: /images/cover-xxx.jpg              # 詳情頁 16:9 大圖
   thumb: /images/project-xxx.jpg            # 列表頁與首頁方格用
   summary: 一句話行銷摘要。
   tags:
     - Web design
     - Web development
   gallery:
     - /images/gallery-1.jpg
     - /images/gallery-2.jpg
   ---

   這是第一段描述文字，會自動渲染成段落。

   ## 你要的小節標題

   這裡放詳細段落。支援 **粗體**、*斜體*、[連結](https://...)、
   清單：

   - 條列一
   - 條列二

   ## 另一個小節

   需要引用就用 `>` 符號。
   ```

3. 把用到的圖片丟到 `public/images/`，檔案用**絕對路徑**引用（`/images/xxx.jpg`）。

4. 儲存後 **Remix dev 會自動 hot reload**，不需要重啟。

---

## 欄位說明

| Frontmatter | 必填 | 說明 |
| ----------- | :-: | --- |
| `title`     | ✅ | 顯示在 `{ ... }` 內的作品類型標題 |
| `slug`      | ✅ | 網址 + 檔名，英數小寫 + `-` |
| `date`      | ✅ | `YYYY-MM-DD`，用於排序與顯示 |
| `order`     |     | 手動排序；留空就按日期 |
| `kind`      | ✅ | 粗分類（Web / Mobile / E-commerce…）|
| `services`  | ✅ | Meta 區 Services 欄顯示 |
| `category`  | ✅ | Meta 區 Category 欄顯示 |
| `client`    | ✅ | Meta 區 Client 欄 + 詳情頁大標題 |
| `website`   |     | 右上角 "Visit website" 按鈕連結 |
| `cover`     | ✅ | 詳情頁 16:9 主圖（絕對路徑）|
| `thumb`     | ✅ | 首頁 & 列表頁方格縮圖 |
| `summary`   | ✅ | 列表頁卡片上的一句話 |
| `tags`      |     | 文字標籤陣列（保留用）|
| `gallery`   |     | 詳情頁底部圖廊陣列；不填就不顯示 |

---

## 支援的 Markdown 語法

- 一般 `##` / `###` 標題，會自動套用 Manrope 字型與設計系統樣式
- 段落、**粗體**、*斜體*、行內 `code`
- 無序清單（自動加上 accent 綠圓點）
- 超連結（自動加 accent 底線）
- 引用（`>`）會轉成淺色框
- 圖片 `![alt](/images/xxx.jpg)` 會自動套用 20 px 圓角

所有樣式都在 `app/routes/projects.$slug.tsx` 底部的
`.project-body` 區段定義，想調就改那邊。

---

## 刪除 / 下架

把對應的 `.md` 檔刪掉即可，列表頁會立刻不再顯示。
如果首頁的 `Projects` 區還有寫死引用到該 slug，記得到
`app/packages/projects/Projects.tsx` 裡對照修改。

---

## 目前內建專案

| Slug                         | Client                  |
| ---------------------------- | ----------------------- |
| echostream-entertainment     | Stonks inc.             |
| pulsetech-innovations        | PulseTech Innovations   |
| silverlynx-technologies      | SilverLynx Technologies |
| evergreen-solutions          | Evergreen Solutions     |

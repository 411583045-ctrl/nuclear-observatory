# 核能觀測站

繁體中文核能科普小遊戲，包含八題互動問答、台電發電成本比較及核安會環境輻射站點資料。

## 本機預覽

需安裝 Node.js 18 以上。於專案目錄執行：

```sh
npx http-server . -p 8080
```

開啟 http://localhost:8080。也可使用任何靜態網頁伺服器。輻射資料透過 HTTP 讀取，因此請使用伺服器開啟。

如要更新本機輻射資料，執行：

```sh
node scripts/update-radiation.cjs
```

## GitHub Pages 部署

1. 將此專案上傳至 GitHub 儲存庫，預設分支使用 main 或 master。
2. 在儲存庫的 Settings → Pages → Build and deployment，將 Source 設為 GitHub Actions。
3. 在 Actions 頁面執行 Deploy nuclear observatory，或推送至 main／master 觸發部署。
4. 完成後從 Pages 設定頁開啟網站。

工作流程會在推送、手動執行及每 15 分鐘的排程嘗試更新官方 CSV 並部署。GitHub 排程可能延遲，且依儲存庫狀態停用。若資料更新失敗，該次部署會停止，既有網站保留。網頁顯示各站官方監測時間，並提供核安會原站連結。

## 資料來源

- [核安會環境輻射監測網](https://rmsp.nusc.gov.tw/index.html)
- [核安會即時監測 CSV](https://www.nusc.gov.tw/open/gammamonitor_u.csv)
- [政府資料開放平臺資料集](https://data.gov.tw/dataset/119233)
- [台電各種發電方式之發電成本](https://hc1.taipower.com.tw/media/wsmhgaiw/%E5%90%84%E7%A8%AE%E7%99%BC%E9%9B%BB%E6%96%B9%E5%BC%8F%E4%B9%8B%E7%99%BC%E9%9B%BB%E6%88%90%E6%9C%AC-115%E5%B9%B43%E6%9C%88%E5%BA%95%E6%AD%A2.pdf)

成本圖使用台電自發電力的 113 年審定決算與 114 年自編決算。資料不代表家庭電價或新建電廠成本。更新成本時可修改 app.js 的 costs 及網頁資料來源。

站長的話可在 index.html 的首頁及關於本站區塊修改。題目與解析位於 app.js 的 questions。

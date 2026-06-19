# Foo/server

`server/` 是 FooCheck 的裝置端專案，採用 MakeCode / PXT 開發，目標平台為 micro:bit。這個專案負責實體裝置上的主要邏輯，並可在 MakeCode 中直接編輯或作為延伸模組引用。

## 專案用途

- 提供 micro:bit 端的主要執行邏輯
- 使用 MakeCode Blocks 與 TypeScript 雙向編輯
- 搭配 `core`、`radio`、`microphone` 等套件完成裝置功能

## 專案結構

- `main.ts`：主要程式入口
- `main.blocks`：對應的積木版內容
- `test.ts`：測試程式
- `pxt.json`：PXT 專案設定與依賴描述
- `pxt_modules/`：專案使用的模組來源

## 開發與驗證

在 `server/` 目錄下可使用以下指令：

- `pxt build`：編譯專案
- `pxt test`：執行測試
- `pxt deploy`：部署到目標裝置

## 匯入方式

1. 開啟 MakeCode。
2. 建立新專案或使用 Import 匯入現有專案。
3. 若要當作延伸模組使用，可在 Extensions 中加入此 repository。

## 備註

本 README 只說明 `server/` 的專案用途與結構；根目錄 README 則保留整體專案架構說明。

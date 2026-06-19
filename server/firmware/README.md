# Foo/server - Firmware

`firmware/` 是 FooCheck 的 micro:bit 裝置端程式，採用 PXT 開發框架與 TypeScript 實作。

## 專案概覽

- 開發語言：TypeScript
- 目標平台：micro:bit
- 主要依賴：`core`、`radio`、`microphone`
- 編輯器：TypeScript 優先

## 專案結構

- `main.ts`：主程式入口
- `test.ts`：測試程式
- `pxt.json`：PXT 專案設定與依賴
- `pxt_modules/`：PXT 模組來源

## 開發指令

在 `firmware/` 目錄下執行：

- `pxt build`：編譯專案
- `pxt test`：執行測試
- `pxt deploy`：部署到 micro:bit 裝置

## 備註

這是一個純 TypeScript 專案，使用 PXT 工具鏈進行編譯與部署。

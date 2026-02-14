# Pomodoro Timer

Next.js (App Router) と Tailwind CSS で作ったモダンなポモドーロタイマーです。

## 機能

- **25分（作業） / 5分（休憩）** の切り替え
- 開始・一時停止・リセット
- **完了セッションの履歴**（ローカルストレージに保存）
- Apple 風のシンプルなデザイン（ガラスモーフィズム・ダークモード対応）

## セットアップ

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## ビルド

```bash
npm run build
npm start
```

## 技術スタック

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

## よくあるエラーと対処

- **`EADDRINUSE: address already in use :::3000`**  
  ポート 3000 が使用中です。別のポートで起動してください:  
  `npm run dev:alt` → [http://localhost:3001](http://localhost:3001)

- **`Cannot find module 'next'`**  
  依存関係が入っていません。プロジェクト直下で `npm install` を実行してください。

- **ビルドがおかしい・キャッシュでこまった**  
  `npm run clean` で `.next` を削除してから、もう一度 `npm run dev` を実行してください。

# DOMINO 公式LP

Next.js 14 + TypeScript + Tailwind CSS

## セットアップ

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

---

## ファイル構成

```
├── app/
│   ├── layout.tsx        # メタデータ・フォント設定
│   ├── page.tsx          # セクション組み立て
│   └── globals.css       # ブランドCSS変数・共通クラス
├── components/
│   ├── Nav.tsx           # ナビゲーション（スクロール追従）
│   ├── FV.tsx            # ファーストビュー
│   ├── Empathy.tsx       # 共感パート + 3領域
│   ├── MidCTA.tsx        # 中盤CTA
│   ├── Instructor.tsx    # 講師紹介 + Why DOMINO
│   ├── Voice.tsx         # 受講生の声
│   ├── Plan.tsx          # 料金プラン
│   ├── FAQ.tsx           # よくある質問（アコーディオン）
│   └── FinalCTA.tsx      # 最終CTA + フッター + スティッキーCTA
└── lib/
    └── constants.ts      # 全コンテンツ定数（ここを編集するだけで全文言変更可）
```

---

## コンテンツ更新方法

`lib/constants.ts` のみ編集すればOKです。

| 変数 | 内容 |
|------|------|
| `CTA_URL` | 全CTAの遷移先URL |
| `PILLARS` | 3領域の説明文 |
| `INSTRUCTORS` | 講師情報・実績・引用 |
| `WHY_REASONS` | なぜこの2人か |
| `VOICES` | 受講生の声 |
| `PLAN_FEATURES` | プランの含まれるもの |
| `FAQS` | よくある質問 |

---

## 講師写真の設定

`lib/constants.ts` の `INSTRUCTORS` 配列内の `image` を変更します。

```ts
// 変更前
image: null,

// 変更後（public/images/ に画像を置いた場合）
image: "/images/pachi.jpg",
```

---

## デプロイ（Vercel）

```bash
npx vercel
```

または GitHub と Vercel を連携するだけで自動デプロイされます。

---

## 注意事項

- 高額商材のため、特定商取引法に基づく表記・プライバシーポリシーのページは別途用意してください
- Google Analytics 4 + Google Tag Manager の設定は `app/layout.tsx` に追加してください
- 受講生の声の掲載には本人同意を取ってください

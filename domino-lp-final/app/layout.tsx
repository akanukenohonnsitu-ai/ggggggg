import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOMINO | 外見改善 × ショートSNS攻略",
  description:
    "外見と発信を揃えた瞬間、人生は連鎖的に伸びる。DOMINOは、スキルを売るのではなく、あなたが勝てる配置を作るプロジェクトだ。",
  openGraph: {
    title: "DOMINO | 外見改善 × ショートSNS攻略",
    description: "努力してるのに勝てない人へ。原因は"配置"です。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./css/style.css";
import "./css/theme.css";
import "./css/inview.css";

export const metadata: Metadata = {
  title: "キッチンカー（フードトラック）・お弁当屋さん・パン屋さん向け ランディングページ",
  description: "ここにサイト説明を入れます",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="home">
        {children}

        {/* jQueryの読み込み */}
        <Script
          src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"
          strategy="beforeInteractive"
        />

        {/* パララックス（inview） */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/protonet-jquery.inview/1.1.2/jquery.inview.min.js"
          strategy="afterInteractive"
        />
        <Script src="/js/jquery.inview_set.js" strategy="afterInteractive" />

        {/* このテンプレート専用のスクリプト */}
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

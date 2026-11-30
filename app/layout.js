import "./globals.css";
import localFont from "next/font/local";
import { Lusitana } from "next/font/google";

const inter = localFont({
  src: [
    { path: "../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const lusitana = Lusitana({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lusitana",
  display: "swap",
});

export const metadata = {
  title: "React에서 Next.js로 실습",
  description: "Next.js 서버 컴포넌트와 클라이언트 상태 실습",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`${inter.variable} ${lusitana.variable}`}>{children}</body>
    </html>
  );
}

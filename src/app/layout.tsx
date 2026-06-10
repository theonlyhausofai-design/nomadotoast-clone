import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const syne = localFont({
  src: "../../public/fonts/syne-variable.woff2",
  variable: "--font-syne",
  display: "swap",
  weight: "400 800",
});

const spaceMono = localFont({
  src: [
    {
      path: "../../public/fonts/space-mono-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/space-mono-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/space-mono-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

const mangoGrotesque = localFont({
  src: "../../public/fonts/MangoGrotesque-Bold.woff2",
  variable: "--font-mango-grotesque",
  display: "swap",
  weight: "700",
});

export const metadata: Metadata = {
  title: "Jo / NomadaToast - AI Website Recreation",
  description: "Portfolio website recreation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${syne.variable} ${spaceMono.variable} ${mangoGrotesque.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

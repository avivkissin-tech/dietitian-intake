import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "שאלון קליטה תחילת ליווי",
  description: "מלא/י את שאלון הקליטה לפני הפגישה הראשונה עם אביב",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#18191B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

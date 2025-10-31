import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سلام | Welcome",
  description: "A warm Persian greeting experience."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

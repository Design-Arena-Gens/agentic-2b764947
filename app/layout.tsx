import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "אחוזים בחיי היום יום",
  description: "הסברים וכלי חישוב אינטואיטיביים להבנת אחוזים במצבים היומיומיים",
  metadataBase: new URL("https://agentic-2b764947.vercel.app")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trade0Carbon — Institutional Carbon Credit Exchange",
  description: "Blockchain-verified carbon credit exchange infrastructure for energy companies, compliance desks, and structured product teams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

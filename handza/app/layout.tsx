import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HANDZA — Connecting the Right Hands to the Right Work",
  description: "Sri Lanka's on-demand labor marketplace. Find verified workers or flexible jobs instantly.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vijay & Rashmika | Wedding Invitation",
  description: "We invite you to celebrate our wedding day with us.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
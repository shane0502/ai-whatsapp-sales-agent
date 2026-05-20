import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI WhatsApp Sales Agent",
  description: "AI sales assistant for WhatsApp lead capture and follow-up."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

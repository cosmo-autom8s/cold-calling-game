import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cold Calling Game",
  description: "A gamified 50-client cold calling tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PitSense AI",
    template: "%s | PitSense AI",
  },
  description:
    "An intelligent Formula 1 pit-stop prediction application powered by machine learning.",
  keywords: [
    "Formula 1",
    "pit stop prediction",
    "machine learning",
    "XGBoost",
    "motorsport analytics",
    "CIS6005",
  ],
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
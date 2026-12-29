import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saanjh Family Clinic | Care with clarity",
  description:
    "A multilingual clinic website demo for clear care, transparent fees and patient rights in Maharashtra.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

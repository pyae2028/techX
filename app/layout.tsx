import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech X PhoneSpecs",
  description: "Every phone spec. One clean place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

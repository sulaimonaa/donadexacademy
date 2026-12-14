import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DonadeX Academy — Make room for what's next",
  description:
    "Practical, expert-led courses to help you build new skills and create a future you're proud of.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

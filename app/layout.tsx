import type { Metadata } from "next";
import "./phones.css";
import "./globals.css";
import "./typography.css";
import "./ui.css";
export const metadata: Metadata = {
  title: "Uvali | Discover Promotions Across African Markets",
  description:
    "Always pay less by knowing more. Meet Uvali, the upcoming app for discovering relevant promotions across African markets. Starting in South Africa. Join early access.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}


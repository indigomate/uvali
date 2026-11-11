import type { Metadata } from "next";
import localFont from "next/font/local";
import "./phones.css";
import "./globals.css";
import "./typography.css";
import "./ui.css";
import "./brand-refresh.css";
import "./editorial-refresh.css";
import "./auth.css";
import { AuthProvider } from "@/components/providers/AuthProvider";

const displayFont = localFont({
  src: "../public/fonts/anton.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});
const bodyFont = localFont({
  src: "../public/fonts/dm-sans.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Uvali | Discover Promotions Across African Markets",
  description:
    "Always pay less by knowing more. Meet Uvali, the upcoming app for discovering relevant promotions across African markets. Starting in South Africa. Join early access.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-ZA"
      className={displayFont.variable + " " + bodyFont.variable}
    >
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

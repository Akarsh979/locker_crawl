import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Treasure Locker",
  description: "A game-themed password locker",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import { Geist_Mono, Great_Vibes } from "next/font/google";
import { WishlistProvider } from "@/components/WishlistProvider";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

export const metadata = {
  title: "Cycle Clothes",
  description: "Belanja pakaian preloved dan salurkan donasi pakaian untuk korban bencana alam.",
};

export const viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistMono.variable} ${greatVibes.variable} min-h-dvh scroll-smooth antialiased bg-brand-green`}
    >
      <body className="min-h-dvh flex flex-col bg-brand-green">
        <WishlistProvider>{children}</WishlistProvider>
      </body>
    </html>
  );
}

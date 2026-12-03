import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Negar Nobakhti",
  description: "Negar Nobakhti's personal portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
          <main className="flex flex-1 w-full max-w-6xl flex-col items-center py-32 px-16 sm:items-start">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

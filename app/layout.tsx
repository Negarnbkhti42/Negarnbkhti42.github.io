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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="m-0 min-h-full bg-background font-body text-foreground">
        <div className="w-full overflow-hidden">
          {children}
          <footer className="flex min-h-[260px] w-full items-center justify-between bg-[#171826] px-[max(48px,calc((100%-1120px)/2))] py-[60px] text-white max-[700px]:min-h-[300px] max-[700px]:flex-col max-[700px]:items-start max-[700px]:justify-center max-[700px]:gap-7 max-[700px]:px-8 max-[700px]:py-12">
            <div>
              <p className="mb-[10px] text-[#b6b6c7]">
                Have a project or opportunity?
              </p>
              <h2 className="m-0 text-[clamp(32px,4vw,52px)] tracking-[-.04em]">
                Let&apos;s create something meaningful.
              </h2>
            </div>
            <a
              className="inline-flex items-center justify-center gap-5 rounded-full bg-white py-[15px] pr-5 pl-6 text-sm font-bold text-[#171826] transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Get in touch{" "}
              <span className="grid size-[26px] place-items-center rounded-full bg-accent text-white">
                ↗
              </span>
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}

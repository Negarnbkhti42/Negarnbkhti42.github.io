import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/dist/client/link";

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
          <nav
            className="mx-auto flex h-[76px] w-[min(1120px,calc(100%-48px))] items-center justify-between border-b border-line max-[700px]:w-[calc(100%-32px)]"
            aria-label="Primary navigation"
          >
            <a
              className="grid size-[38px] place-items-center rounded-full border-2 border-foreground text-[13px] font-extrabold"
              href="#top"
            >
              NN
            </a>
            <div className="flex gap-8 text-sm text-[#4b5565] [&_a:hover]:text-accent max-[700px]:hidden">
              <Link href="/experiences">Experience</Link>
              <Link href="/#skills">Skills</Link>
              <Link href="/#projects">Projects</Link>
            </div>
            <a
              className="rounded-full border border-foreground px-[18px] py-[10px] text-[13px] font-bold transition-colors hover:bg-foreground hover:text-white max-[700px]:px-3 max-[700px]:py-2"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Let&apos;s talk
            </a>
          </nav>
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

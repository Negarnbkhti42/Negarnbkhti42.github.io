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
            className="page-container flex h-19 items-center justify-between border-b border-line"
            aria-label="Primary navigation"
          >
            <Link
              className="grid size-9.5 place-items-center rounded-full border-2 border-foreground text-sm font-extrabold"
              href="/#top"
            >
              NN
            </Link>
            <div className="flex gap-8 text-sm text-[#4b5565] [&_a:hover]:text-accent max-mobile:hidden">
              <Link href="/experiences">Experience</Link>
              <Link href="/#skills">Skills</Link>
              <Link href="/#projects">Projects</Link>
            </div>
            <a
              className="rounded-full border border-foreground px-4.5 py-2.5 text-sm font-bold transition-colors hover:bg-foreground hover:text-white max-mobile:px-3 max-mobile:py-2"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Let&apos;s talk
            </a>
          </nav>
          {children}
          <footer className="footer-gutter flex min-h-65 w-full items-center justify-between bg-[#171826] py-15 text-white max-mobile:min-h-75 max-mobile:flex-col max-mobile:items-start max-mobile:justify-center max-mobile:gap-7 max-mobile:py-12">
            <div>
              <p className="mb-2.5 text-[#b6b6c7]">
                Have a project or opportunity?
              </p>
              <h2 className="m-0 text-footer tracking-tight">
                Let&apos;s create something meaningful.
              </h2>
            </div>
            <a
              className="inline-flex items-center justify-center gap-5 rounded-full bg-white py-4 pr-5 pl-6 text-sm font-bold text-[#171826] transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Get in touch{" "}
              <span className="grid size-6.5 place-items-center rounded-full bg-accent text-white">
                ↗
              </span>
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}

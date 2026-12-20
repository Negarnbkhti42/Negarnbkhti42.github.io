import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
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

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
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
      className={`${notoSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="m-0 min-h-dvh bg-background text-foreground">
        <div className="w-full min-h-dvh flex flex-col overflow-hidden">
          <nav
            className="page-container shrink-0 flex h-19 items-center justify-between border-b border-line"
            aria-label="Primary navigation"
          >
            <Link
              className="grid size-9.5 place-items-center rounded-full border-2 border-foreground text-sm font-extrabold"
              href="/"
            >
              NN
            </Link>
            <div className="hidden gap-8 text-sm text-muted [&_a:hover]:text-accent tablet:flex">
              <Link href="/">About</Link>
              <Link href="/#skills">Skills</Link>
              <Link href="/resume">Resum&eacute;</Link>
              <Link href="/projects">Projects</Link>
            </div>
            <a
              className="rounded-full border border-foreground px-3 py-2 text-sm font-bold transition-colors hover:bg-foreground hover:text-surface tablet:px-4.5 tablet:py-2.5"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Let&apos;s talk
            </a>
          </nav>
          <main className="page-container grow-1 shrink-0 basis-auto">
            {children}
          </main>
          <footer className="footer-gutter shrink-0 flex min-h-75 w-full flex-col items-start justify-center gap-7 bg-footer-background py-12 text-surface tablet:min-h-65 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-0 tablet:py-15">
            <div>
              <p className="mb-2.5 text-footer-muted">
                Have a project or opportunity?
              </p>
              <h2 className="m-0 text-footer tracking-tight">
                Let&apos;s create something meaningful.
              </h2>
            </div>
            <a
              className="inline-flex items-center justify-center gap-5 rounded-full bg-surface py-4 pr-5 pl-6 text-sm font-bold text-footer-background transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark hover:text-surface"
              href="mailto:negar.nobakhti01@gmail.com"
            >
              Get in touch{" "}
              <span className="grid size-6.5 place-items-center rounded-full bg-accent text-surface">
                ↗
              </span>
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}

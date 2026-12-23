import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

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
      data-scroll-behavior="smooth"
      className={`${notoSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="m-0 min-h-dvh bg-background text-foreground">
        <div className="w-full min-h-dvh flex flex-col overflow-hidden">
          <Navigation />
          <main className="page-container grow-1 shrink-0 basis-auto">
            {children}
          </main>
          <footer className="footer-gutter shrink-0 flex min-h-75 w-full flex-col items-start justify-center gap-7 bg-footer-background py-12 text-surface tablet:min-h-65 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-0 desktop:py-15">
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

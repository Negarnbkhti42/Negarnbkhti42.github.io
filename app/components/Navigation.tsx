"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const links = [
  { href: "/about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/resume", label: "Resum\u00e9" },
  { href: "/projects", label: "Projects" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <nav
      className="page-container relative flex h-19 shrink-0 items-center justify-between border-b border-line"
      aria-label="Primary navigation"
    >
      <Link
        className="grid size-9.5 place-items-center rounded-full border-2 border-foreground text-sm font-extrabold"
        href="/"
      >
        NN
      </Link>
      <div className="hidden gap-8 text-sm text-muted [&_a:hover]:text-accent tablet:flex">
        {links.map(({ href, label }) => (
          <Link href={href} key={label}>
            {label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-2.5">
        <a
          className="rounded-full border border-foreground px-3 py-2 text-sm font-bold transition-colors hover:bg-foreground hover:text-surface tablet:px-4.5 tablet:py-2.5"
          href="mailto:negar.nobakhti01@gmail.com"
        >
          Let&apos;s talk
        </a>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label="Open navigation menu"
          className="grid size-10 place-items-center rounded-full border border-line text-lg tablet:hidden"
          onClick={() => setIsOpen(!isOpen)}
          ref={menuButtonRef}
          type="button"
        >
          <FaBars aria-hidden="true" />
        </button>
      </div>
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-background px-6 pb-12 pt-6 transition-[transform,opacity] duration-300 ease-out tablet:hidden ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-full opacity-0"
        }`}
        id="mobile-navigation"
        inert={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-line pb-5">
          <Link
            className="grid size-9.5 place-items-center rounded-full border-2 border-foreground text-sm font-extrabold"
            href="/"
            onClick={() => setIsOpen(false)}
          >
            NN
          </Link>
          <button
            aria-label="Close navigation menu"
            className="grid size-10 place-items-center rounded-full border border-line text-xl"
            onClick={() => {
              setIsOpen(false);
              menuButtonRef.current?.focus();
            }}
            ref={closeButtonRef}
            type="button"
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="flex grow flex-col justify-center gap-5 text-3xl font-bold"
        >
          {links.map(({ href, label }) => (
            <Link
              className="transition-colors hover:text-accent"
              href={href}
              key={label}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            className="mt-4 w-fit rounded-full border border-foreground px-5 py-3 text-base transition-colors hover:bg-foreground hover:text-surface"
            href="mailto:negar.nobakhti01@gmail.com"
            onClick={() => setIsOpen(false)}
          >
            Let&apos;s talk
          </a>
        </nav>
      </div>
    </nav>
  );
}

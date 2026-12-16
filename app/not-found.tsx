import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-130 items-center py-18 tablet:min-h-155 tablet:py-25">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 desktop:grid-cols-[1fr_0.9fr] desktop:gap-20">
        <div>
          <p className="mb-5 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-widest text-accent">
            <span className="size-2 rounded-full bg-accent" />
            404 / Page not found
          </p>
          <h1 className="m-0 max-w-xl text-header leading-tight font-medium tracking-tight">
            Looks like this page took a{" "}
            <span className="text-accent">wrong turn.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            The page you&apos;re looking for isn&apos;t here. Let&apos;s get you
            back.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              className="inline-flex items-center justify-center gap-5 rounded-full bg-foreground py-4 pr-5 pl-6 text-sm font-bold text-surface transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark"
              href="/"
            >
              Back to home
              <span className="grid size-6.5 place-items-center rounded-full bg-surface text-foreground">
                ↗
              </span>
            </Link>
            <Link
              className="text-sm font-bold text-foreground transition-colors hover:text-accent"
              href="/projects"
            >
              Explore projects
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto grid aspect-square w-full max-w-100 place-items-center overflow-hidden rounded-3xl border border-line bg-surface"
        >
          <div className="absolute size-[72%] rounded-full border border-accent/15" />
          <div className="absolute size-[52%] rounded-full border border-accent/20" />
          <div className="absolute top-[18%] right-[21%] size-5 rounded-full bg-accent opacity-70" />
          <div className="absolute bottom-[22%] left-[19%] size-3 rounded-full bg-status opacity-70" />
          <span className="relative text-[clamp(5rem,18vw,10rem)] leading-none font-extrabold tracking-tighter text-accent-soft">
            404
          </span>
          <span className="absolute bottom-[18%] rounded-full border border-line bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted">
            Lost in the portfolio
          </span>
        </div>
      </div>
    </section>
  );
}

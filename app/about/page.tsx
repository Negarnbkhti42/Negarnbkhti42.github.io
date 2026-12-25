import Image from "next/image";
import Link from "next/link";
import {
  FaAsterisk,
  FaBookOpen,
  FaDumbbell,
  FaGamepad,
  FaHands,
  FaPeopleGroup,
  FaPersonSwimming,
  FaPuzzlePiece,
  FaUtensils,
  FaUsersViewfinder,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import styles from "./about.module.css";

const hobbies = [
  {
    name: "Crocheting",
    note: "One stitch at a time",
    icon: FaHands,
    iconColor: "text-accent",
    tilt: "md:rotate-[-2deg]",
  },
  {
    name: "Swimming",
    note: "Former regional team swimmer",
    icon: FaPersonSwimming,
    iconColor: "text-accent-dark",
    tilt: "md:rotate-[1.5deg]",
  },
  {
    name: "Cooking",
    note: "A little bit of everything",
    icon: FaUtensils,
    iconColor: "text-status",
    tilt: "md:rotate-[2deg]",
  },
  {
    name: "Jigsaw puzzles",
    note: "The joy is in the details",
    icon: FaPuzzlePiece,
    iconColor: "text-foreground",
    tilt: "md:rotate-[-1.5deg]",
  },
  {
    name: "Anime & Manga",
    note: "Always open to a recommendation",
    icon: FaBookOpen,
    iconColor: "text-accent-dark",
    tilt: "md:rotate-[1deg]",
  },
  {
    name: "Gaming",
    note: "A different kind of world-building",
    icon: FaGamepad,
    iconColor: "text-accent",
    tilt: "md:rotate-[-2deg]",
  },
  {
    name: "Gym",
    note: "Strong mind, strong body",
    icon: FaDumbbell,
    iconColor: "text-status",
    tilt: "md:rotate-[1.5deg]",
  },
];

const interests = [
  {
    number: "01",
    title: "People before pixels",
    description:
      "I’m studying Human–Computer Interaction at Universität Siegen. I love learning what people need, then turning those insights into thoughtful, usable experiences.",
    icon: FaUsersViewfinder,
  },
  {
    number: "02",
    title: "Curious maker energy",
    description:
      "From a scrappy prototype to a carefully refactored system, I’m happiest learning by making—and making things better as I go.",
    icon: FaWandMagicSparkles,
  },
  {
    number: "03",
    title: "Better, together",
    description:
      "Good ideas grow through collaboration. I enjoy working across disciplines, sharing what I learn, and contributing to open-source projects.",
    icon: FaPeopleGroup,
  },
];

export default function AboutPage() {
  return (
    <div className="pb-20 pt-8 tablet:pb-28 tablet:pt-12">
      <header className="relative overflow-hidden rounded-[2rem] bg-accent-soft px-6 py-9 tablet:px-10 tablet:py-12 desktop:px-14 desktop:py-16">
        <span
          aria-hidden="true"
          className={`${styles.floaty} absolute right-[8%] top-[11%] hidden text-4xl text-accent desktop:block`}
        >
          <FaAsterisk />
        </span>
        <span
          aria-hidden="true"
          className={`${styles.floatySlow} absolute bottom-[15%] left-[45%] hidden text-3xl text-accent-dark desktop:block`}
        >
          <FaAsterisk />
        </span>
        <div className="relative z-1 grid items-center gap-9 tablet:grid-cols-[1fr_0.8fr] tablet:gap-7 desktop:grid-cols-[1fr_0.72fr] desktop:gap-12">
          <div className="order-2 tablet:order-1">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-accent-dark">
              A little more human than my GitHub
            </p>
            <h1 className="m-0 max-w-160 text-5xl leading-[1.04] font-extrabold tracking-[-0.06em] text-foreground tablet:text-6xl desktop:text-7xl">
              Curious by nature.
              <span className="mt-1 block font-serif font-normal italic text-accent">
                A maker at heart.
              </span>
            </h1>
            <p className="mt-6 mb-0 max-w-125 text-base leading-relaxed text-muted tablet:text-lg">
              I&apos;m Negar—a software engineer and HCI master&apos;s student{" "}
              who cares about the people on the other side of the screen. When{" "}
              I&apos;m away from one, I&apos;m usually making, moving, or
              getting happily lost in a good story.
            </p>
            <a
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-surface transition-colors hover:bg-accent-dark"
              href="#little-joys"
            >
              Meet the off-duty me <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div
            className={`${styles.photoCard} relative order-1 mx-auto w-fit rotate-2 rounded-[1.5rem] bg-surface p-3 pb-12 shadow-xl tablet:order-2 tablet:rotate-3`}
          >
            <div className="relative size-56 overflow-hidden rounded-[1rem] bg-accent-soft tablet:size-64 desktop:size-76">
              <Image
                alt="Negar Nobakhti"
                className="object-cover object-[center_18%]"
                fill
                priority
                sizes="(min-width: 900px) 304px, (min-width: 700px) 256px, 224px"
                src="/Negar_Headshot_nobg.png"
              />
            </div>
            <p className="absolute inset-x-0 bottom-3 m-0 text-center font-serif text-xl italic text-foreground">
              hi, I&apos;m Negar!
            </p>
            <span
              aria-hidden="true"
              className={`${styles.floatySlow} absolute -right-5 -top-5 grid size-12 place-items-center rounded-full bg-accent text-xl text-surface shadow-md`}
            >
              <FaWandMagicSparkles aria-hidden="true" />
            </span>
          </div>
        </div>
      </header>

      <section aria-labelledby="curious-heading" className="py-16 tablet:py-22">
        <div className="mb-8 flex items-end justify-between gap-4 tablet:mb-10">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
              The things that make me, me
            </p>
            <h2
              className="m-0 text-3xl font-extrabold tracking-tight text-foreground tablet:text-4xl"
              id="curious-heading"
            >
              What I care about
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="hidden text-4xl text-accent tablet:block"
          >
            <FaAsterisk />
          </span>
        </div>
        <div className="grid gap-4 tablet:grid-cols-3 tablet:gap-5">
          {interests.map((interest) => {
            const InterestIcon = interest.icon;

            return (
              <article
                className="rounded-[1.5rem] border border-line bg-surface p-6 tablet:p-7"
                key={interest.number}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-widest text-muted">
                    {interest.number} / {interests.length}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-xl text-accent"
                  >
                    <InterestIcon />
                  </span>
                </div>
                <h3 className="m-0 text-xl font-extrabold text-foreground">
                  {interest.title}
                </h3>
                <p className="mt-3 mb-0 text-sm leading-relaxed text-muted">
                  {interest.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="joys-heading"
        className="relative overflow-hidden rounded-[2rem] bg-footer-background px-6 py-10 text-surface tablet:px-10 tablet:py-14"
        id="little-joys"
      >
        <span
          aria-hidden="true"
          className={`${styles.floaty} absolute right-8 top-8 hidden text-5xl text-accent desktop:block`}
        >
          <FaAsterisk />
        </span>
        <div className="relative z-1">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            Currently collecting little joys
          </p>
          <h2
            className="m-0 max-w-140 text-3xl leading-tight font-extrabold tracking-tight tablet:text-4xl"
            id="joys-heading"
          >
            Things I love when the laptop is closed
          </h2>
          <p className="mt-4 mb-8 max-w-130 text-sm leading-relaxed text-footer-muted tablet:text-base">
            I like hobbies with a hands-on, try-it-and-see kind of feeling. Some
            are quiet, some get me moving—and all of them make room for
            curiosity.
          </p>

          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 tablet:grid-cols-3 tablet:gap-4 desktop:grid-cols-4">
            {hobbies.map((hobby, index) => {
              const HobbyIcon = hobby.icon;

              return (
                <li
                  className={`${styles.hobbyCard} ${hobby.tilt} min-h-36 rounded-[1.25rem] border border-line bg-surface p-4 text-foreground tablet:min-h-40 tablet:p-5`}
                  key={hobby.name}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className={`text-2xl ${hobby.iconColor}`}
                  >
                    <HobbyIcon />
                  </span>
                  <h3 className="mt-3 mb-1 text-base font-extrabold tablet:text-lg">
                    {hobby.name}
                  </h3>
                  <p className="m-0 text-xs leading-relaxed text-muted tablet:text-sm">
                    {hobby.note}
                  </p>
                </li>
              );
            })}
            <li className="flex min-h-36 items-center justify-center rounded-[1.25rem] border border-dashed border-footer-muted p-4 text-center font-serif text-lg italic text-footer-muted tablet:min-h-40 tablet:p-5">
              Always up for
              <br />
              trying something new <span className="ml-2">↗</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-5 px-1 pt-14 tablet:flex-row tablet:items-center tablet:pt-18">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            Your turn
          </p>
          <h2 className="m-0 text-2xl font-extrabold tracking-tight text-foreground tablet:text-3xl">
            What are you making lately?
          </h2>
        </div>
        <Link
          className="inline-flex items-center gap-3 rounded-full border border-foreground px-5 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-foreground hover:text-surface"
          href="mailto:negar.nobakhti01@gmail.com"
        >
          Tell me about it <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}

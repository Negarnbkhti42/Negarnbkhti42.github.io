import Image from "next/image";
import Experience from "./components/Experience";
import Divider from "./components/Divider";

import experiences from "./data/experiences.json";
import educations from "./data/education.json";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-background">
      <main className="flex flex-1 w-full max-w-6xl flex-col items-center justify-between py-32 px-16 bg-background sm:items-start">
        <div className="flex flex-col items-start justify-center w-full gap-4 md:flex-row md:items-start">
          <div className="flex items-center justify-center w-[20rem] md:w-[20rem] md:min-w-[20rem] bg-gbd-surface rounded-[10px] backdrop-blur-[10px] border-2 border-gbd-rim ">
            <Image
              src="/Headshot.png"
              alt="headshot"
              width={300}
              height={400}
              className="rounded-[10px] object-cover w-full"
            />
          </div>
          <div className="flex flex-col gap-4 md:pl-8">
            <h1 className="text-4xl font-bold">Negar Nobakhti</h1>
            <p className="text-lg text-justify">
              HCI master’s student at Universität Siegen with a strong
              foundation in software development and user-centered design.
              Passionate about creating usable, impactful, and maintainable
              digital systems through thoughtful problem-solving, collaboration,
              and continuous learning.
            </p>
          </div>
        </div>
        {/* work experiences */}
        <div className="flex flex-col items-start justify-center w-full gap-4 mt-2">
          <h2 className="text-2xl font-bold">Work Experience</h2>
          <div className="flex flex-col gap-4 w-full">
            {experiences.map((experience) => (
              <Experience
                key={`${experience.company}-${experience.startDate}`}
                {...experience}
              />
            ))}
          </div>
        </div>
        <Divider />
        {/* education */}
        <div className="flex flex-col items-start justify-center w-full gap-4 mt-2">
          <h2 className="text-2xl font-bold">Education</h2>
          <div className="flex flex-col gap-4 w-full">
            {educations.map((edu) => (
              <Experience key={`${edu.company}-${edu.startDate}`} {...edu} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

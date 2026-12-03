import Image from "next/image";
import Experience from "./components/Experience";

import educations from "./data/education.json";
import experiences from "./data/experiences.json";

export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-start justify-center w-full gap-4 md:flex-row md:items-center">
        <div className="flex items-center justify-center w-[20rem] md:w-[20rem] md:min-w-[20rem] bg-primary rounded-md">
          <Image
            src="/Negar_Headshot_nobg.png"
            alt="headshot"
            width={300}
            height={400}
            className=" rounded-md object-cover w-full h-auto"
          />
        </div>
        <div className="flex flex-col gap-4 md:pl-8">
          <h1 className="text-4xl font-bold">Negar Nobakhti</h1>
          <p className="text-lg text-justify">
            HCI master&apos;s student at Universität Siegen with a strong
            foundation in software development and user-centered design.
            Passionate about creating usable, impactful, and maintainable
            digital systems through thoughtful problem-solving, collaboration,
            and continuous learning.
          </p>
        </div>
      </div>
      {/* work experiences */}
      <div className="flex flex-col items-start justify-center w-full gap-4 mt-8">
        <div className="flex flex-col items-center justify-center self-center gap-2">
          <h2 className="text-3xl font-bold">Work Experience</h2>
          <span className="w-2/3 h-1 bg-primary"></span>
        </div>
        <div className="flex flex-col gap-4 w-full">
          {experiences.map((experience) => (
            <Experience
              key={`${experience.company}-${experience.startDate}`}
              {...experience}
            />
          ))}
        </div>
      </div>
      {/* education */}
      <div className="flex flex-col items-start justify-center w-full gap-4 mt-8">
        <div className="flex flex-col items-center justify-center self-center gap-2">
          <h2 className="text-3xl font-bold">Education</h2>
          <span className="w-2/3 h-1 bg-primary"></span>
        </div>
        <div className="flex flex-col gap-4 w-full">
          {educations.map((edu) => (
            <Experience key={`${edu.company}-${edu.startDate}`} {...edu} />
          ))}
        </div>
      </div>
    </div>
  );
}

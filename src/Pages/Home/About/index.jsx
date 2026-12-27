const skills = [
  { name: "HTML & CSS", width: "50%" },
  { name: "React JS", width: "70%" },
  { name: "JavaScript", width: "60%" },
  { name: "Next JS", width: "50%" },
];

const achievements = [
  { value: "10+", label: "YEARS OF EXPERIENCE" },
  { value: "90+", label: "PROJECTS COMPLETED" },
  { value: "15+", label: "HAPPY CLIENTS" },
];

export default function About() {
  return (
    <section
      id="about"
      className="flex flex-col items-start md:items-center justify-center gap-12 md:gap-15 my-12 mx-[6%] md:my-18 md:mx-[10%]"
    >
      <div className="relative">
        <h1 className="md:px-7.5 text-[40px] md:text-[60px] font-semibold">
          About me
        </h1>
        <img
          src={`${import.meta.env.BASE_URL}assets/theme_pattern.svg`}
          alt=""
          className="w-[100px] md:w-[160px] absolute bottom-0 -right-10 md:right-0 -z-10"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-15 w-full">
        <div className="hidden md:block shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}assets/about_profile.svg`}
            alt=""
            className="w-[300px] rounded-[10px]"
          />
        </div>

        <div className="flex flex-col gap-12 flex-1">
          <div className="flex flex-col gap-4 text-lg font-medium leading-[25px] md:leading-normal">
            <p>
              I am an experienced Frontend Developer with over a decade of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.
            </p>
            <p>
              My passion for frontend development is not only reflected in my
              extensive experience but also in the enthusiasm and dedication I
              bring to each project.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex gap-5 items-center transition-transform duration-300 hover:scale-105"
              >
                <p className="min-w-[90px] md:min-w-[130px] text-base md:text-xl font-medium">
                  {skill.name}
                </p>
                <hr
                  className="outline-none border-none h-1.5 md:h-2 rounded-full bg-[linear-gradient(264deg,#DF8908_-5.09%,#B415FF_106.28%)]"
                  style={{ width: skill.width }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full justify-between md:justify-around items-center mb-12">
        {achievements.map((item, index) => (
          <div key={item.label} className="contents">
            <div className="flex flex-col items-center gap-2.5 md:gap-2 transition-transform duration-500 hover:scale-112">
              <h1 className="text-[28px] md:text-[40px] font-bold bg-[linear-gradient(270deg,#DF8908_50.41%,#B415FF_90.25%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">
                {item.value}
              </h1>
              <p className="text-xs md:text-lg font-medium text-center">
                {item.label}
              </p>
            </div>
            {index < achievements.length - 1 && (
              <hr className="h-12 md:h-16 w-[1px] bg-white/30 border-0" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

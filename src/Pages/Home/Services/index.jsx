const servicesData = [
  {
    s_no: "01",
    s_name: "Web design",
    s_desc: "Web development is the process of building, programming...",
  },
  {
    s_no: "02",
    s_name: "Graphics design",
    s_desc: "Web development is the process of building, programming...",
  },
  {
    s_no: "03",
    s_name: "Social media",
    s_desc: "Web development is the process of building, programming...",
  },
  {
    s_no: "04",
    s_name: "App design",
    s_desc: "Web development is the process of building, programming...",
  },
  {
    s_no: "05",
    s_name: "Digital marketing",
    s_desc: "Web development is the process of building, programming...",
  },
  {
    s_no: "06",
    s_name: "Content writing",
    s_desc: "Web development is the process of building, programming...",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="flex flex-col items-start md:items-center justify-center gap-[70px] md:gap-20 my-5 mx-[6%] md:my-18 md:mx-[10%]"
    >
      <div className="relative">
        <h1 className="md:px-7.5 text-[40px] md:text-[60px] font-semibold">
          My Services
        </h1>
        <img
          src={`${import.meta.env.BASE_URL}assets/theme_pattern.svg`}
          alt=""
          className="w-[100px] md:w-[160px] absolute bottom-0 -right-10 md:right-0 -z-10"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-7.5 mb-12 w-full">
        {servicesData.map((service) => (
          <div
            key={service.s_no}
            className="flex flex-col justify-center gap-2.5 p-5 md:p-7.5 rounded-[10px] border-2 border-white transition-all duration-400 cursor-pointer hover:border-[#ff00ff] hover:bg-[linear-gradient(45deg,#3f0028,#582300)] hover:scale-105"
          >
            <h3 className="text-[22px] font-semibold">{service.s_no}</h3>
            <h2 className="text-xl md:text-[30px] font-extrabold bg-[linear-gradient(270deg,#DF8908_50%,#B415FF_100%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">
              {service.s_name}
            </h2>
            <p className="text-[#d4d4d4] text-base md:text-xl leading-[26px] md:leading-[30px] max-w-[300px]">
              {service.s_desc}
            </p>
            <div className="flex gap-2.5 items-center mt-5">
              <p>Read More</p>
              <img src={`${import.meta.env.BASE_URL}assets/arrow_icon.svg`} alt="" className="w-5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

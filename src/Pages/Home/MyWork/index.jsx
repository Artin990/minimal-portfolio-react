const projectsData = [
  { w_no: 1, w_img: `${import.meta.env.BASE_URL}assets/project_1.svg` },
  { w_no: 2, w_img: `${import.meta.env.BASE_URL}assets/project_2.svg` },
  { w_no: 3, w_img: `${import.meta.env.BASE_URL}assets/project_3.svg` },
  { w_no: 4, w_img: `${import.meta.env.BASE_URL}assets/project_4.svg` },
  { w_no: 5, w_img: `${import.meta.env.BASE_URL}assets/project_5.svg` },
  { w_no: 6, w_img: `${import.meta.env.BASE_URL}assets/project_6.svg` },
];

export default function MyWork() {
  return (
    <section
      id="work"
      className="flex flex-col items-start md:items-center justify-center gap-12 md:gap-20 my-12 mx-[6%] md:my-20 md:mx-[10%]"
    >
      <div className="relative">
        <h1 className="md:px-7.5 text-[40px] md:text-[60px] font-semibold">
          My latest work
        </h1>
        <img
          src={`${import.meta.env.BASE_URL}assets/theme_pattern.svg`}
          alt=""
          className="w-[100px] md:w-[160px] absolute bottom-0 -right-10 md:right-0 -z-10"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7.5 w-full">
        {projectsData.map((work) => (
          <img
            key={work.w_no}
            src={work.w_img}
            alt=""
            className="w-full transition-all duration-300 cursor-pointer hover:scale-110 hover:border-4 hover:border-[#ff00ff] hover:rounded-[10px]"
          />
        ))}
      </div>

      <button
        type="button"
        className="flex items-center gap-2.5 rounded-full border-2 border-white px-7.5 py-3.5 md:px-10 md:py-5 text-base md:text-xl font-medium my-2.5 md:mb-5 max-md:mx-auto transition-all duration-500 cursor-pointer hover:gap-5 md:hover:gap-7.5 bg-transparent text-white"
      >
        <span>Show More</span>
        <img src={`${import.meta.env.BASE_URL}assets/arrow_icon.svg`} alt="" className="w-6" />
      </button>
    </section>
  );
}

export default function Hero() {
  return (
    <section id="home" className="flex items-center flex-col gap-5">
      <img
        src={`${import.meta.env.BASE_URL}assets/profile_img.svg`}
        alt=""
        className="mt-12 md:mt-7.5 w-[200px] md:w-[240px] rounded-full"
      />

      <h1 className="text-center w-[90%] md:w-[65%] text-[35px] md:text-[65px] font-semibold leading-tight md:leading-[70px] mt-2.5 md:mt-0">
        <span className="bg-[linear-gradient(270deg,#DF8908_10%,#B415FF_100%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">
          I&apos;m Alex Bennett,
        </span>{" "}
        frontend developer based in USA.
      </h1>

      <p className="w-[80%] md:w-1/2 text-center text-base md:text-lg leading-[25px] md:leading-[30px] my-1 md:my-0">
        I am a frontend developer from California, USA with 10 years of
        experience in multiple companies like Microsoft, Tesla and Apple.
      </p>

      <div className="flex items-center gap-2.5 md:gap-6 font-medium mb-12">
        <a
          href="#contact"
          className="px-5 py-4 md:px-7.5 md:py-5 rounded-[40px] md:rounded-full bg-[linear-gradient(264deg,#DF8908_-5.09%,#B415FF_106.28%)] text-sm md:text-base text-white no-underline border-2 border-transparent hover:border-white cursor-pointer transition-colors"
        >
          Connect with me
        </a>

        <a
          href="#about"
          className="px-7.5 py-4 md:px-14 md:py-5 rounded-[40px] md:rounded-full border-2 border-white hover:border-[#b415ff] text-sm md:text-base text-white no-underline cursor-pointer transition-colors"
        >
          My resume
        </a>
      </div>
    </section>
  );
}

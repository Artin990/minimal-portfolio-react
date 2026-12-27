import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="my-12 mx-[6%] md:mx-[10%] flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="flex flex-col gap-3">
          <img src={`${import.meta.env.BASE_URL}assets/footer_logo.svg`} alt="" className="w-[100px]" />
          <p className="text-base max-w-[450px] text-[#d8d8d8]">
            I am a frontend developer from, USA with 10 years of experience in
            companies like Microsoft, Tesla and Apple.
          </p>
        </div>

        <form
          onSubmit={handleSubscribe}
          className="flex items-center gap-2 md:gap-4"
        >
          <div className="flex items-center gap-5 px-4 py-3 md:px-5 md:py-3.5 rounded-full bg-[#32323B] border-2 border-transparent hover:border-white transition-colors max-md:max-w-[210px]">
            <img
              src={`${import.meta.env.BASE_URL}assets/user_icon.svg`}
              alt=""
              className="w-[22px] max-md:hidden"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Enter your email"
              className="outline-none border-none bg-transparent text-[#a0a0a0] text-base md:text-lg w-full"
            />
          </div>

          <button
            type="submit"
            className="text-sm md:text-base px-5 py-3.5 md:px-10 md:py-4.5 rounded-full bg-[linear-gradient(264deg,#DF8908_-5.09%,#B415FF_106.28%)] text-white cursor-pointer transition-transform duration-300 hover:scale-110 shrink-0"
          >
            {subscribed ? "Subscribed!" : "Subscribe"}
          </button>
        </form>
      </div>

      <hr className="border-white/20" />

      <div className="flex flex-col-reverse md:flex-row justify-between gap-4 text-sm md:text-base">
        <p>© 2023 Alex Bennett. All rights reserved.</p>
        <div className="flex gap-3 md:gap-8 mb-2.5 md:mb-0">
          <p className="cursor-pointer hover:text-white/80">Term of Services</p>
          <p className="cursor-pointer hover:text-white/80">Privacy Policy</p>
          <a href="#contact" className="text-white no-underline hover:text-white/80">
            Connect with me
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill out all fields.");
      return;
    }
    setStatus("Message sent successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-start md:items-center justify-center gap-10 md:gap-20 my-12 mx-[6%] md:my-20 md:mx-[10%]"
    >
      <div className="relative">
        <h1 className="md:px-7.5 text-[40px] md:text-[60px] font-semibold">
          Get in touch
        </h1>
        <img
          src={`${import.meta.env.BASE_URL}assets/theme_pattern.svg`}
          alt=""
          className="w-[100px] md:w-[160px] absolute bottom-0 -right-10 md:right-0 -z-10"
        />
      </div>

      <div className="w-full flex flex-col md:flex-row justify-between gap-7.5">
        <div className="flex flex-col gap-5 md:basis-[40%] max-md:mb-7.5">
          <h1 className="text-[35px] md:text-[50px] font-bold bg-[linear-gradient(270deg,#DF8908_80%,#B415FF_100%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">
            Let&apos;s talk
          </h1>
          <p className="max-w-[550px] text-[#d8d8d8] text-base leading-[25px]">
            I&apos;m currently avaliable to take on new projects, so feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>

          <div className="flex flex-col gap-6 text-[#d8d8d8] text-lg md:text-[22px]">
            <div className="flex items-center gap-3 md:gap-4.5">
              <img
                src={`${import.meta.env.BASE_URL}assets/mail_icon.svg`}
                alt=""
                className="w-5 md:w-[25px]"
              />
              <p>greatstackdev@gmail.com</p>
            </div>
            <div className="flex items-center gap-3 md:gap-4.5">
              <img
                src={`${import.meta.env.BASE_URL}assets/call_icon.svg`}
                alt=""
                className="w-5 md:w-[25px]"
              />
              <p>+772-825-524</p>
            </div>
            <div className="flex items-center gap-3 md:gap-4.5">
              <img
                src={`${import.meta.env.BASE_URL}assets/location_icon.svg`}
                alt=""
                className="w-5 md:w-[25px]"
              />
              <p>CA, United States</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:basis-[55%] flex flex-col items-start gap-4 w-full"
        >
          <label className="text-[#d8d8d8] text-sm md:text-base">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-none outline-none w-full py-4.5 pl-5 pr-4 rounded bg-[#32323c] text-[#a0a0a0] text-lg"
          />

          <label className="text-[#d8d8d8] text-sm md:text-base">
            Your Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-none outline-none w-full py-4.5 pl-5 pr-4 rounded bg-[#32323c] text-[#a0a0a0] text-lg"
          />

          <label className="text-[#d8d8d8] text-sm md:text-base">
            Write your message here
          </label>
          <textarea
            rows={8}
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="border-none outline-none w-full py-4.5 pl-5 pr-4 rounded bg-[#32323c] text-[#a0a0a0] text-lg"
          />

          <button
            type="submit"
            className="border-none text-white rounded-full bg-[linear-gradient(264deg,#DF8908_-5.09%,#B415FF_106.28%)] text-lg px-10 py-4.5 mt-4 cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            Submit now
          </button>

          {status && <p className="text-sm text-[#d8d8d8]">{status}</p>}
        </form>
      </div>
    </section>
  );
}

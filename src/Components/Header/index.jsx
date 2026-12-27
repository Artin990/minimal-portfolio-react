import { useState } from "react";

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About Me", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "work", label: "Portfolio", href: "#work" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menu, setMenu] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="flex items-center justify-between my-5 mx-[6%] md:mx-[10%] relative">
      <a href="#home">
        <img src={`${import.meta.env.BASE_URL}assets/logo.svg`} alt="" className="w-[100px]" />
      </a>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
        className="md:hidden bg-transparent border-0 cursor-pointer"
      >
        <img src={`${import.meta.env.BASE_URL}assets/menu_open.svg`} alt="" className="w-[30px]" />
      </button>

      <ul
        className={`flex items-center list-none gap-10 text-base max-md:fixed max-md:flex-col max-md:items-start max-md:top-0 max-md:gap-[30px] max-md:bg-[#1f0016] max-md:w-[300px] max-md:h-full max-md:z-20 max-md:pt-[100px] transition-[right] duration-500 ${
          mobileOpen ? "max-md:right-0" : "max-md:-right-[300px]"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          className="md:hidden absolute top-[30px] right-[7%] bg-transparent border-0 cursor-pointer"
        >
          <img src={`${import.meta.env.BASE_URL}assets/menu_close.svg`} alt="" className="w-[30px]" />
        </button>

        {navItems.map((item) => (
          <li
            key={item.id}
            className="flex flex-col max-md:flex-row max-md:text-[22px] max-md:pl-[50px] max-md:gap-5 gap-1.5 cursor-pointer"
          >
            <a
              href={item.href}
              onClick={() => {
                setMenu(item.id);
                setMobileOpen(false);
              }}
              className="no-underline text-white"
            >
              {item.label}
            </a>
            {menu === item.id && (
              <img
                src={`${import.meta.env.BASE_URL}assets/nav_underline.svg`}
                alt=""
                className="flex mx-auto max-md:my-auto"
              />
            )}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="hidden md:inline-block px-5 py-3.5 rounded-full bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] text-base text-white no-underline cursor-pointer transition-transform duration-500 hover:scale-105"
      >
        Connect With Me
      </a>
    </header>
  );
}

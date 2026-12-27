import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import MyWork from "./MyWork";
import Contact from "./Contact";

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <Hero />
      <About />
      <Services />
      <MyWork />
      <Contact />
    </div>
  );
}

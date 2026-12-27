import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";

export default function App() {
  return (
    <div className="relative overflow-x-clip bg-[#161513] text-white min-h-screen">
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
    </div>
  );
}

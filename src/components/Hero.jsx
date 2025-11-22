import Navbar from "./Navbar";
import HeroImg from "../assets/Heroimg.png";
import { Play } from "lucide-react";

const Hero = () => {
  return (
    <div
      className="w-full overflow-hidden px-4 md:px-[80px]"
      style={{
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Navbar />

      {/* MAIN HERO WRAPPER */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-0 mt-10">
        {/* LEFT TEXT SECTION */}
        <div className="space-y-5 md:w-[50%] w-full relative">
          <h3 className="font-bold text-[#DF6951] text-sm">
            BEST DESTINATIONS AROUND THE WORLD
          </h3>

          <div className="relative">
            <h1 className="text-5xl lg:text-7xl text-[#181E4B] volkhov-bold font-bold leading-tight md:w-[545px]">
              Travel, enjoy and live a new and full life
            </h1>
          </div>

          <p className="text-[#5E6282] poppins-medium md:w-[450px]">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-6 items-center">
            <button className="bg-yellow-500 text-white py-3 px-6 rounded-md">
              Find out more
            </button>

            <div className="flex gap-3 items-center">
              <span className="bg-[#DF6951] rounded-full p-3">
                <Play fill="white" className="w-3 h-3 text-white" />
              </span>
              <p className="text-[#686D77]">Play Demo</p>
            </div>
          </div>
        </div>

        {/* RIGHT HERO IMAGE */}
        <div className="md:w-[50%] w-full flex justify-center mt-10 md:mt-0">
          <img
            src={HeroImg}
            alt=""
            className="w-[90%] max-w-[650px] h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;

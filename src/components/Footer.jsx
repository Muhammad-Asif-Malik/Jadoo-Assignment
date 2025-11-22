import { FaFacebookF, FaTwitter } from "react-icons/fa";
import googlePlay from "../assets/Google Play.png";
import playStore from "../assets/Play Store.png";

const Footer = () => {
  return (
    <div className="mb-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 px-6 md:px-0 lg:grid-cols-5 my-16 gap-5 md:gap-0">
        {/* logo section */}
        <div>
          <h1 className="poppins-medium text-4xl mb-5">Jadoo.</h1>
          <p className="poppins-medium text-sm text-[#5E6282]">
            Book your trip in minute, get full Control for much longer.
          </p>
        </div>
        {/* nav-1 section */}
        <div className="lg:pl-10">
          <h1 className="poppins-bold text-lg mb-5">Comapny</h1>
          <ul className="text-[#5E6282] space-y-2 poppins-medium">
            <li>About</li>
            <li>Careers</li>
            <li>Mobile</li>
          </ul>
        </div>
        {/* nav-2 section */}
        <div className="lg:pl-10">
          <h1 className="poppins-bold text-lg mb-5">Contact</h1>
          <ul className="text-[#5E6282] space-y-2 poppins-medium">
            <li>Help/FAQ</li>
            <li>Press</li>
            <li>Affilates</li>
          </ul>
        </div>
        {/* nav-3 section */}
        <div className="lg:pl-10">
          <h1 className="poppins-bold text-lg mb-5">More</h1>
          <ul className="text-[#5E6282] space-y-2 poppins-medium">
            <li>Airlinefees</li>
            <li>Airline</li>
            <li>Low fare tips</li>
          </ul>
        </div>
        {/* social links */}
        {/* social links */}
        <div className="space-y-3">
          <div className="flex gap-3 items-center">
            <span className="bg-white shadow rounded-full p-3">
              <FaFacebookF />
            </span>

            {/* Instagram styled Figma way */}
            <span
              className="
        w-[45px] h-[45px]
        rounded-full 
        bg-gradient-to-b from-[#FF946D] to-[#FF7D68]
        shadow-[0_2px_10px_rgba(0,0,0,0.1)]
        flex items-center justify-center
      "
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </span>

            <span className="bg-white shadow rounded-full p-3">
              <FaTwitter />
            </span>
          </div>

          <p className="text-[#5E6282] poppins-medium text-lg">
            Discover our app
          </p>

          <div className="flex gap-2">
            <img src={googlePlay} alt="" className="w-[107px] h-[35px]" />
            <img src={playStore} alt="" className="w-[100px] h-[35px]" />
          </div>
        </div>
      </div>
      <p className="text-center poppins-medium text-[#5E6282]">
        All rights reserved@jadoo.co
      </p>
    </div>
  );
};

export default Footer;

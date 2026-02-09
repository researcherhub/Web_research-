import { IoIosTrendingUp } from "react-icons/io";
import { navbarOptions } from "../../data/data";
import { Link } from "react-router-dom";

const Navbar = () => {
  const TrendingUp = ({ className = "" }) => (
    <IoIosTrendingUp size={18} className={className} />
  );
  
  return (
    <div className="w-full flex items-center justify-between gap-5 px-6 py-3 w-full border-b border-gray-200 shadow-sm">
      <div className="flex gap-1 items-center">
        <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center">
          <TrendingUp className="text-white font-bold"/>
        </div>
        <span className="font-bold text-lg">Researcher Hub</span>
      </div>
      <div className="flex gap-5 items-center font-semibold text-base">
        {navbarOptions.map((option) => (
          <Link
            key={option.name}
            to={option.link}
            className="text-black hover:text-blue-600 transition-colors duration-300"
          >
            {option.name}
          </Link>
        ))}
      </div>
      <div className="flex gap-6 items-center">
        <div className="text-black hover:text-blue-600 transition-colors duration-300">
          Sign In
        </div>
        <div className="text-white px-4 rounded-md py-1 bg-blue-600 hover:bg-blue-700 transition-colors duration-300">
          Get Started
        </div>
      </div>
    </div>
  )
}

export default Navbar;
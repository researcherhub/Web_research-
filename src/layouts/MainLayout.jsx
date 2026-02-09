import { useState } from "react";
import { Outlet } from "react-router-dom";
import { HiOutlineBars3CenterLeft } from "react-icons/hi2";
import NavbarModal from "../components/globals/NavbarModal";
import Navbar from "../components/globals/Navbar";

const MainLayout = () => {
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <>
      <div className="hidden lg:block">
        <Navbar />
      </div>
      <div className="lg:hidden flex items-center justify-between px-5 py-3 border-b border-gray-200">
        <HiOutlineBars3CenterLeft
          size={22}
          className="cursor-pointer"
          onClick={() => setMobileNav(true)}
        />
      </div>

      <div className="h-full w-full">
        <div
          className="w-full overflow-y-auto"
          style={{
            backdropFilter: mobileNav ? "blur(8px)" : "",
          }}
        >
          <Outlet />
        </div>
        {mobileNav && <NavbarModal onClose={() => setMobileNav(false)} />}
      </div>
    </>
  );
};

export default MainLayout;

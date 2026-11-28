
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { useState } from "react";
import Navlist from "./Navlist";
import Header from "./Header";

export default function Navbar() {
  const [mobMenu, setMobMenu] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="hidden lg:flex max-w-7xl mx-auto px-6 py-2.5 justify-center items-center gap-2">
        <Navlist navItem="Home" link="/" active />
        <Navlist
          navItem="Tender"
          link="http://vbspu.ac.in/vbspu/list-of-tenders"
        />
        <Navlist
          navItem="Downloads"
          link="http://vbspu.ac.in/vbspu/download/"
        />
        <Navlist
          navItem="Contact Us"
          link="http://vbspu.ac.in/vbspu/contact-us/"
        />
        <Navlist
          navItem="Student Grievance"
          link="http://www.vbspu.ac.in/student-grievance/"
        />
      </div>

      {/* Mobile nav */}
      <div className="lg:hidden flex justify-between items-center px-4 py-3 bg-gradient-to-r from-slate-900 to-blue-900 border-b-2 border-amber-500">
        <div className="text-2xl font-extrabold tracking-wider vbspu text-white">
          VBSPU
        </div>
        <button
          type="button"
          onClick={() => setMobMenu(!mobMenu)}
          aria-label="Toggle Menu"
          className="text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          {mobMenu ? (
            <HiX className="text-2xl" />
          ) : (
            <HiMenuAlt4 className="text-2xl" />
          )}
        </button>
      </div>

      {mobMenu && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-3 space-y-1">
          <div onClick={() => setMobMenu(false)}>
            <Navlist navItem="Home" link="/" active />
          </div>
          <Navlist
            navItem="Tender"
            link="http://vbspu.ac.in/vbspu/list-of-tenders"
          />
          <Navlist
            navItem="Downloads"
            link="http://vbspu.ac.in/vbspu/download/"
          />
          <Navlist
            navItem="Contact Us"
            link="http://vbspu.ac.in/vbspu/contact-us/"
          />
          <Navlist
            navItem="Student Grievance"
            link="http://www.vbspu.ac.in/student-grievance/"
          />
        </div>
      )}
    </nav>
  );
}

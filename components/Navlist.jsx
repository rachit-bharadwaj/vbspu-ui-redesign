import Link from "next/link";
import React from "react";

const Navlist = ({ navItem, link, active }) => {
  return (
    <Link href={link}>
      <a
        className={`block px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
          active
            ? "bg-blue-900 text-white shadow-sm"
            : "text-slate-700 hover:bg-blue-50 hover:text-blue-900"
        }`}
      >
        {navItem}
      </a>
    </Link>
  );
};

export default Navlist;
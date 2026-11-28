import Image from "next/image";
import React from "react";

function Header() {
  return (
    <header className="hidden lg:block bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-b-4 border-amber-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center gap-6">
        <div className="flex items-center shrink-0 bg-white/95 p-2 rounded-xl shadow-md">
          <Image
            src="/vbspu-logo.png"
            objectFit="contain"
            height={60}
            width={60}
            alt="VBSPU Logo"
          />
        </div>

        <div className="text-center text-white vbspu">
          <h1 className="text-2xl xl:text-3xl font-extrabold tracking-wide leading-tight">
            VEER BAHADUR SINGH PURVANCHAL UNIVERSITY
          </h1>
          <p className="mt-1.5 text-sm text-amber-300 font-medium tracking-wide">
            (a UP state university celebrating 30+ years of excellence)
          </p>
        </div>

        <div className="flex items-center shrink-0 bg-white/95 p-2 rounded-xl shadow-md">
          <Image
            src="/vbs-img.png"
            objectFit="contain"
            height={60}
            width={60}
            alt="Veer Bahadur Singh"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;

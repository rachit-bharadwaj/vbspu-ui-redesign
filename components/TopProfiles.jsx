import Link from "next/link";
import React from "react";

const TopProfiles = () => {
  function Cards(props) {
    return (
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 overflow-hidden flex flex-col items-center text-center p-8 border-t-4 border-t-blue-900">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200/80 px-3.5 py-1 rounded-full mb-5">
          {props.designation}
        </span>
        <div className="mb-5">
          <img
            className="h-40 w-40 object-cover rounded-full ring-4 ring-blue-900/10 shadow-md"
            src={props.img}
            alt={props.title}
          />
        </div>
        <h3 className="text-lg font-bold text-slate-900 vbspu">
          {props.title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 mb-6">{props.occupation}</p>
        <Link href={props.readmore}>
          <a className="mt-auto inline-flex items-center px-5 py-2 text-sm font-medium text-blue-900 border border-blue-900/30 hover:bg-blue-900 hover:text-white rounded-full transition-colors duration-200">
            read more
          </a>
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Cards
          designation="Our Hon'ble Chancellor"
          img="./top-profiles/anandi.jpg"
          title="Smt. Anandiben Patel"
          occupation="Chancellor of VBSPU & Governor of UP"
          readmore="http://164.100.190.32/en/page/profile"
        />

        <Cards
          designation="Our Hon'ble Vice Chancellor"
          img="./top-profiles/nirmala.jpg"
          title="Prof. Nirmala S. Mourya"
          occupation="Vice Chancellor of VBSPU"
          readmore="http://www.vbspu.ac.in/vice-chancellor"
        />
      </div>
    </section>
  );
};

export default TopProfiles;

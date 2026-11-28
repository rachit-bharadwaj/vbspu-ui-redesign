import Link from "next/link";
import React from "react";
import { CgNotes } from "react-icons/cg";
import { BiFootball } from "react-icons/bi";
import { FaGraduationCap } from "react-icons/fa";
import { RiPagesLine } from "react-icons/ri";
import { VscFeedback } from "react-icons/vsc";
import { AiOutlineStop } from "react-icons/ai";

export const OtherLinks = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <Link href="http://www.vbspu.ac.in/wp-content/uploads/2016/02/ignou.pdf">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <CgNotes className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">IGNOU</p>
          </a>
        </Link>

        <Link href="http://www.vbspu.ac.in/vbspu/sports-council/">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <BiFootball className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">Sports</p>
          </a>
        </Link>

        <Link href="http://vbspurvanchaluniversity.blogspot.com/">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <FaGraduationCap className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">University Blog</p>
          </a>
        </Link>

        <Link href="http://vbspuexams.com/">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <RiPagesLine className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">Examination Forms</p>
          </a>
        </Link>

        <Link href="http://www.vbspu.ac.in/feedback-form/">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <VscFeedback className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">Feedback Form</p>
          </a>
        </Link>

        <Link href="http://www.vbspu.ac.in/vbspu/anti-ragging/">
          <a className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm hover:shadow-md hover:border-blue-800 hover:-translate-y-0.5 transition-all duration-200 group">
            <AiOutlineStop className="text-2xl text-blue-900 group-hover:text-amber-600 transition-colors" />
            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-900">Anti Ragging</p>
          </a>
        </Link>
      </div>
    </section>
  );
};

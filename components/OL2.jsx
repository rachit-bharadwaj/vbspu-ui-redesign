import React from "react";
import Link from "next/link";

export const OL2 = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="http://vbspu.ac.in/online">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            Online Generation of Provisional/Migration Certificate
          </a>
        </Link>
        <Link href="http://www.vbspu.ac.in/verify-migration-provisional-certificate/">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            Verify Migration/Provisional Certificate
          </a>
        </Link>
        <Link href="http://heecontent.upsdc.gov.in/Home.aspx">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            UP Higher Education Digital Library
          </a>
        </Link>
        <Link href="http://www.vbspu.ac.in/new-education-policy-faq/">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            नई शिक्षा नीति 2020
          </a>
        </Link>
        <Link href="http://tr.vbspuexams.com/">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            Award Verification
          </a>
        </Link>
        <Link href="http://www.vbspu.ac.in/university-vdo/">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            University Video
          </a>
        </Link>
        <Link href="http://www.vbspu.ac.in/training-placement/">
          <a className="bg-white border border-slate-200/90 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all duration-200 text-center">
            Training & Placement
          </a>
        </Link>
      </div>
    </section>
  );
};

import React from "react";
import Link from "next/link"

export const Highlights = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Highlights */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 px-6 py-4 border-b-2 border-amber-500">
            <h3 className="text-lg font-bold text-white vbspu">Highlights</h3>
          </div>
          <div className="p-6 flex-1">
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/admission-4/">
                  <a className="block leading-relaxed">
                    Click here for new admission through PUCAT 2021 for the session 2021-22
                  </a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/online-fee20">
                  <a className="block leading-relaxed">
                    Click here for submitting online fees (session 2021-22) for university campus students
                  </a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://upgovernor.nic.in/">
                  <a className="block leading-relaxed">
                    Website of the Raj Bhavan, Uttar Pradesh
                  </a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.nad.gov.in/">
                  <a className="block leading-relaxed">
                    Website of of National Academic Depository (NAD)
                  </a>
                </Link>
              </li>
              <li className="hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/training-placement/">
                  <a className="block leading-relaxed">
                    More than 1000 students are placed in three consecutive academic sessions.
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Latest News */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 px-6 py-4 border-b-2 border-amber-500">
            <h3 className="text-lg font-bold text-white vbspu">Latest News</h3>
          </div>
          <div className="p-6 flex-1">
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/schedule">
                  <a className="block leading-relaxed">परीक्षा से सम्बंधित सूचनाएं</a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/admission-4/">
                  <a className="block leading-relaxed">प्रवेश से संबंधित सूचना</a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/noticescircular/">
                  <a className="block leading-relaxed">महाविद्यालय से सम्बंधित सूचनाएं</a>
                </Link>
              </li>
              <li className="hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/notice-4/">
                  <a className="block leading-relaxed">Notice for Colleges</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Announcement */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-slate-900 to-blue-900 px-6 py-4 border-b-2 border-amber-500">
            <h3 className="text-lg font-bold text-white vbspu">Announcement</h3>
          </div>
          <div className="p-6 flex-1">
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://phdsupervisor.vbspuexams.com/PHD_Registration.aspx">
                  <a className="block leading-relaxed">Click here for applying Ph.D Guide</a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/campus-courses/">
                  <a className="block leading-relaxed">Examination Notice(Campus Courses)</a>
                </Link>
              </li>
              <li className="pb-3 border-b border-slate-100 hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/cctv">
                  <a className="block leading-relaxed">मुख्य परीक्षा २०२२ हेतु cctv से निगरानी हेतु सूचना</a>
                </Link>
              </li>
              <li className="hover:text-blue-900 transition-colors">
                <Link href="http://www.vbspu.ac.in/wp-content/uploads/2022/03/Supervisor-notice.jpg">
                  <a className="block leading-relaxed">शोध निर्देशकों हेतु ऑनलाइन आवेदन पत्र भरे जाने के सम्बन्ध में</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

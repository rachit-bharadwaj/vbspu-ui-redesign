import React from 'react'
import Link from 'next/link'

// Icons import
import { AiFillFacebook } from "react-icons/ai";
import { AiFillTwitterSquare } from "react-icons/ai";
import { AiFillYoutube } from "react-icons/ai";
import { AiFillInstagram } from "react-icons/ai";
import { AiFillLinkedin } from "react-icons/ai";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-amber-500 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li className="hover:text-amber-400 transition-colors"><Link href="http://vbspu.ac.in/wp-admin">Login</Link></li>
            <li className="hover:text-amber-400 transition-colors"><Link href="http://www.vbspu.ac.in/terms-conditions/">Terms & Conditions</Link></li>
            <li className="hover:text-amber-400 transition-colors"><Link href="http://www.vbspu.ac.in/privacy-policy/">Privacy Policy</Link></li>
            <li className="hover:text-amber-400 transition-colors"><Link href="http://www.vbspu.ac.in/copyright-statement/">Copyright Statement</Link></li>
            <li className="hover:text-amber-400 transition-colors"><Link href="http://www.vbspu.ac.in/hyperlinking-policy/">Hyperlinking Policy</Link></li>
            <li className="hover:text-amber-400 transition-colors"><Link href="http://www.vbspu.ac.in/statement/">Statement</Link></li>
          </ul>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="text-sm font-medium text-slate-400">Connect with us</p>
            <ul className="flex items-center gap-3">
              <li className="text-2xl hover:text-blue-500 transition-colors"><Link href="https://www.facebook.com/Vbspusocial/"><a><AiFillFacebook /></a></Link></li>
              <li className="text-2xl hover:text-sky-400 transition-colors"><Link href="https://twitter.com/vbspu_official"><a><AiFillTwitterSquare /></a></Link></li>
              <li className="text-2xl hover:text-red-500 transition-colors"><Link href="https://youtube.com/c/VBSPurvanchalUniversityJaunpurUttarPradesh"><a><AiFillYoutube /></a></Link></li>
              <li className="text-2xl hover:text-pink-500 transition-colors"><Link href="https://www.instagram.com/veer_bahadur_singh_purvanchal_/?hl=en"><a><AiFillInstagram /></a></Link></li>
              <li className="text-2xl hover:text-blue-400 transition-colors"><Link href="https://www.linkedin.com/company/veer-bahadur-singh-purvanchal-university-jaunpur-official"><a><AiFillLinkedin /></a></Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy;2022 VBSPU
        </div>
      </div>
    </footer>
  );
};

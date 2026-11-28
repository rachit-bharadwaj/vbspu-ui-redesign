import Link from "next/link";

export const Main = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 sm:p-10">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 vbspu">
            Welcome to VBSPU
          </h2>
          <div className="mt-2 h-1 w-16 bg-amber-500 rounded-full" />
        </div>

        <p className="mb-5 text-sm sm:text-base leading-relaxed text-slate-600">
          Purvanchal University, Jaunpur renamed as Veer Bahadur Singh
          Purvanchal University (in the honour of late Shri Veer Bahadur Singh,
          former Chief Minister of the state), was established on 2nd October
          1987 as an affiliating university under U.P. state university act
          1973. Continuous qualitative and quantitative growth, excellence in
          academic and administrative activities, transparent and efficient
          academic administration have been some of the distinct characteristics
          on the basis of which the university emerged as one of the leading
          university of the country. Started with the 68 affiliated colleges,
          the university now has widened it&apos;s spectrum of activities with 367
          affiliated graduate and post-graduate colleges and students enrollment
          of nearly three lacs and eighty thousand in 5 Districts of Eastern
          Uttar Pradesh.
        </p>

        <p className="mb-7 text-sm sm:text-base leading-relaxed text-slate-600">
          The university is located at 10 km from the historic city of Jaunpur
          on Jaunpur-Shahganj road which divides it&apos;s 171.5 acres campus into
          two. Jaunpur is well connected by Rail, Road and Air ways with other
          States.The infrastructure development, achievement of academic
          excellence, quality assurance in the higher education and
          socio-economic development of this highly backward & rural region of
          Eastern Uttar Pradesh are some of the priority areas for which the
          university is putting its best efforts.
        </p>

        <Link href="http://www.vbspu.ac.in/vbspu/about-university/">
          <a className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 rounded-full shadow-sm transition-colors duration-200">
            read more
          </a>
        </Link>
      </div>
    </section>
  );
};

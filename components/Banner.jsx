import Slideshow from "./Slideshow";

export default function Banner() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 overflow-hidden z-10">
      <div className="rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-900/10 bg-slate-900">
        <Slideshow />
      </div>
    </div>
  );
}

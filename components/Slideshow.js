import { Zoom } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import { HiChevronRight } from "react-icons/hi";
import { HiChevronLeft } from "react-icons/hi";

const Slideshow = () => {
  const images = [
    "images/1.jpg",
    "images/2.jpg",
    "images/3.jpeg",
    "images/4.jpg",
    "images/5.jpeg",
    "images/6.jpg",
    "images/7.jpg",
    "images/8.jpeg",
    "images/9.jpeg",
    "images/10.jpeg",
    "images/11.jpeg",
    "images/12.jpeg",
    "images/13.jpeg",
    "images/14.jpeg",
  ];

  const zoomInProperties = {
    indicators: true,
    scale: 1.2,
    duration: 5000,
    transitionDuration: 500,
    infinite: true,



    prevArrow: (
      <div className="ml-3 cursor-pointer">
        <HiChevronLeft className="text-3xl md:text-4xl text-white bg-slate-900/60 hover:bg-slate-900/90 backdrop-blur-sm p-1.5 rounded-full shadow-lg transition-all" />
      </div>
    ),

    nextArrow: (
      <div className="mr-3 cursor-pointer">
        <HiChevronRight className="text-3xl md:text-4xl text-white bg-slate-900/60 hover:bg-slate-900/90 backdrop-blur-sm p-1.5 rounded-full shadow-lg transition-all" />
      </div>
    ),
  };

  return (
    <Zoom {...zoomInProperties}>
      {images.map((each, index) => (
        <div key={index} className="flex justify-center w-full h-56 sm:h-80 md:h-[420px] lg:h-[480px]">
          <img
            src={each}
            alt={`VBSPU Campus ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </Zoom>
  );
};

export default Slideshow;
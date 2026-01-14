import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { Link, useLocation } from "react-router";

const Banner = ({ bannerSlides = [] }) => {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  if (!bannerSlides.length) return null;

  return (
    <div
      className="
        max-w-[1185px] mx-auto my-8 px-4 md:px-0
        [&_.thumbs-wrapper]:flex [&_.thumbs-wrapper]:justify-center
        [&_.thumb]:border-2 [&_.thumb.selected]:border-success
        [&_.slider-wrapper]:h-[50vh] md:[&_.slider-wrapper]:h-[85vh]
        [&_.slider]:h-full
        [&_.slide]:h-full
        [&_.slide_img]:h-full [&_.slide_img]:object-cover [&_.slide_img]:rounded-xl
        bg-fixed
      "
    >
      <Carousel
        infiniteLoop
        autoPlay
        interval={6000}
        showThumbs={isHomePage}
        animationHandler="fade"
        transitionTime={1000}
      >
        {bannerSlides.map((slide) => (
          <div key={slide.id} className="relative h-full w-full">
            {/* Overlay */}
            <div className="absolute inset-0 z-10 bg-black/40 rounded-xl flex items-center">
              <div
                className={`w-full flex flex-col md:flex-row px-8 md:px-16 gap-8 items-center ${
                  slide.overlay === "right"
                    ? "md:justify-end md:text-right"
                    : "justify-center text-center"
                }`}
              >
                {/* Text */}
                <div className="text-white max-w-md z-20">
                  <div className="border-b-4 border-primary max-w-80 mx-auto"></div>
                  <h1 className="mb-5 text-6xl xl:text-7xl font-extrabold text-shadow-primary text-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-sm md:text-lg mb-6 opacity-90">
                    {slide.subtitle}
                  </p>
                </div>

                {/* Secondary Image */}
                {slide.secondaryImage && (
                  <div className="hidden lg:block shrink-0 z-20">
                    <img
                      src={slide.secondaryImage}
                      alt={slide.title}
                      className="max-h-[50vh] rounded-2xl outline-4 outline-primary object-contain"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Background */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Banner;

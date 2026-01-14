import { FaArrowCircleDown, FaArrowDown } from "react-icons/fa";
import { Link } from "react-router";
import SimpleParallax from "simple-parallax-js";

const Parallax = () => {
  return (
    <div className="relative overflow-hidden hero">
      <SimpleParallax>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg/1200px-Good_Food_Display_-_NCI_Visuals_Online.jpg"
          alt="image"
          className="w-screen h-screen object-cover -z-10"
        />
      </SimpleParallax>
      <div className="absolute bg-linear-to-b inset-0 from-base-content/50 via-base-content/50 to-transparent"></div>
      <div className="hero-overlay"></div>
      <div className="isolate flex flex-col text-neutral-content items-center justify-center gap-12 text-center p-12">
        <div className="max-w-3xl mx-auto">
          <div className="border-b-4 border-primary max-w-40 mx-auto"></div>
          <h1 className="mb-5 text-6xl xl:text-8xl font-extrabold text-shadow-primary text-shadow-lg">
            Order Fresh,
          </h1>
          <div className="mb-5 text-6xl xl:text-8xl font-extrabold text-shadow-primary text-shadow-lg ">
            Delivered Fast
          </div>

          <p className="mb-5 bg-gray-950/45 md:text-balance lg:text-lg xl:text-2xl">
            We deliver your food hot, fresh, and right on schedule—directly to
            the destination you choose. No delays, no compromises, just seamless
            service engineered for your convenience.
          </p>
          <Link to="/menu" className="btn btn-primary">
            Order Now
          </Link>
        </div>

        <div className="">
          <a
            href="#popular"
            className="btn btn-primary btn-circle btn-outline animate-bounce"
          >
            <FaArrowDown />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Parallax;

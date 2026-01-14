import Parallax from "../../Components/Parallax";
import Popular from "../../Components/Popular";
import HowToOrder from "./HowToOrder";
import WhyChooseUs from "./WhyChooseUs";
import CustomerReviews from "./CustomerReviews";
import ServiceHighlights from "./ServiceHighlights";
import HowItWorks from "./HowItWorks";


const Home = () => {
  return (
    <div>
      <Parallax></Parallax>
      <ServiceHighlights />
      <Popular></Popular>
      <HowToOrder></HowToOrder>
      <HowItWorks/>
      <WhyChooseUs />
      <CustomerReviews />
    </div>
  );
};

export default Home;

import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Grid,
  Autoplay,
  Navigation,
  Pagination,
  History,
  EffectCoverflow,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/grid";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const reviews = [
  {
    id: 1,
    name: "Alice Johnson",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    quote: "The food was amazing! Loved the Grilled Salmon and quick delivery.",
  },
  {
    id: 2,
    name: "Michael Lee",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4,
    quote: "Excellent ambiance for dine-in. Staff were friendly and attentive.",
  },
  {
    id: 3,
    name: "Sophia Brown",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    quote: "Chocolate Lava Cake is heavenly. Will order again!",
  },
  {
    id: 4,
    name: "Daniel Smith",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg",
    rating: 4,
    quote: "Fast home delivery and fresh meals every time. Highly recommend!",
  },
  {
    id: 5,
    name: "Emma Wilson",
    avatar: "https://randomuser.me/api/portraits/women/21.jpg",
    rating: 5,
    quote: "Loved the portion sizes and presentation. Truly worth the price.",
  },
  {
    id: 6,
    name: "James Carter",
    avatar: "https://randomuser.me/api/portraits/men/74.jpg",
    rating: 4,
    quote: "Consistent quality and great taste. Perfect for quick lunches.",
  },
  {
    id: 7,
    name: "Olivia Martinez",
    avatar: "https://randomuser.me/api/portraits/women/52.jpg",
    rating: 5,
    quote:
      "The flavors were rich and authentic. One of the best meals I’ve had.",
  },
  {
    id: 8,
    name: "William Anderson",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    rating: 4,
    quote:
      "Great value for money. Packaging was neat and delivery was on time.",
  },
  {
    id: 9,
    name: "Ava Thompson",
    avatar: "https://randomuser.me/api/portraits/women/36.jpg",
    rating: 5,
    quote: "Absolutely loved the desserts. Fresh, tasty, and beautifully made.",
  },
  {
    id: 10,
    name: "Benjamin Harris",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 4,
    quote:
      "Reliable service and good food quality. Will definitely order again.",
  },
];
const loopedReviews = [...reviews, ...reviews];

const CustomerReviews = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">What Our Customers Say</h2>
          <p className="mt-2 text-gray-600">
            Real feedback from our valued customers
          </p>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Grid, Autoplay, Navigation, Pagination, EffectCoverflow]}
          loop={true}
          loopFillGroupWithBlank={false}
          slidesPerView={1}
          centeredSlides={true}
          grabCursor={true}
          effect="coverflow"
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          grid={{
            rows: 2,
            fill: "row",
          }}
          spaceBetween={24}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              grid: { rows: 2 },
            },
            1024: {
              slidesPerView: 3,
              grid: { rows: 2 },
            },
          }}
        >
          {loopedReviews.map((review, index) => (
            <SwiperSlide key={`${review.id}-${index}`}>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all h-full">
                <div className="flex items-center mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">{review.name}</h3>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${
                            i < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm">{review.quote}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CustomerReviews;

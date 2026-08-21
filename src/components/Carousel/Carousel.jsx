import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import LeftNavButton from "./LeftNavButton";
import RightNavButton from "./RightNavButton";
import styles from "./Carousel.module.css";
import "swiper/css";

const Carousel = ({ data, renderItem }) => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className={styles.carouselWrapper}>
      <LeftNavButton
        onClick={() => swiperInstance?.slidePrev()}
        disabled={isBeginning}
      />
      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView="auto"
        onSwiper={(swiper) => {
          setSwiperInstance(swiper);
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        onSlideChange={handleSlideChange}
        onReachBeginning={() => setIsBeginning(true)}
        onReachEnd={() => setIsEnd(true)}
        onFromEdge={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 12 },
          480: { slidesPerView: 3, spaceBetween: 16 },
          640: { slidesPerView: 4, spaceBetween: 20 },
          768: { slidesPerView: 5, spaceBetween: 24 },
          1024: { slidesPerView: 6, spaceBetween: 24 },
          1280: { slidesPerView: 7, spaceBetween: 24 },
        }}
        className={styles.swiper}
      >
        {data.map((item, index) => (
          <SwiperSlide key={item.id || index} className={styles.slide}>
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>
      <RightNavButton
        onClick={() => swiperInstance?.slideNext()}
        disabled={isEnd}
      />
    </div>
  );
};

export default Carousel;

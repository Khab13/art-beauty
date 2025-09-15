import { useRef } from "react";
import s from "./TourSlide.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Button } from "../../Buttons/Button";
import chekpont from "../../../assets/images/icon/reception.svg"
import LefttBtn from "../../../assets/images/icon/left-btn.svg";
import rightBtn from "../../../assets/images/icon/right-btn.svg";
import img1 from "../../../assets/images/png/flower.png"
import img2 from "../../../assets/images/png/left.png"
import img3 from "../../../assets/images/png/right.png"

import "swiper/css"; // 🔹 ҳатман лозим
// import 'swiper/css/navigation'; // агар Navigation истифода барӣ

const slidesData = [
  { img:img1  },
  { img:img2 },
  { img:img3 },

];

export const TourSlide = () => {
  const swiperRef = useRef<any>(null);

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <div className={s.RW_Slider}>
      {/* Кнопкаҳои идоракунӣ */}
      <div className={s.btn}>
        <Button variant="primary" onClick={goPrev}>
          <img src={LefttBtn} alt="prev" />
        </Button>
      
        <Button variant="primary" onClick={goNext}>
          <img src={rightBtn} alt="next" />
        </Button>
      </div>

      {/* Слайдер */}
      <Swiper
        spaceBetween={20}
        slidesPerView={1} // 🔹 Як слайд дар як вақт
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={s.SliderItem}>
              <img src={slide.img} alt="before" />
            </div>
            <img src={chekpont} alt="" className={s.after} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

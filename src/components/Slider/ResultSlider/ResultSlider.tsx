import { useRef } from "react";
import s from "./ResultSlider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Button } from "../../Buttons/Button";
import beforeImg from "../../../assets/images/png/befor.png";
import afterImg from "../../../assets/images/png/after.png";
import LefttBtn from "../../../assets/images/icon/left-btn.svg";
import rightBtn from "../../../assets/images/icon/right-btn.svg";
import btwIcon from "../../../assets/images/icon/beetwin.png";
import after from "../../../assets/images/icon/After.svg";
import newImg1 from "../../../assets/images/jpeg/after.jpeg"
import newImg2 from "../../../assets/images/jpeg/before.jpeg"
import newImg3 from "../../../assets/images/jpeg/b.jpeg"
import newImg4 from "../../../assets/images/jpeg/n.jpeg"
import Ai from "../../../assets/images/jpeg/Ai.jpeg"
import AiImg from "../../../assets/images/jpeg/Aiafter.jpeg"

import "swiper/css"; // 🔹 ҳатман лозим
// import 'swiper/css/navigation'; // агар Navigation истифода барӣ

const slidesData = [
  { before: beforeImg, after: afterImg },
  { before: newImg1, after: newImg2 },
  { before: newImg4, after: newImg3 },
  { before: AiImg, after: Ai },
];

export const ResultSlider = () => {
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
        <div className={s.bitweenSlider}>
          <img src={btwIcon} alt="" />
        </div>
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
              <img src={slide.before} alt="before" />
              <img src={slide.after} alt="after" />
            </div>
            <img src={after} alt="" className={s.after} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

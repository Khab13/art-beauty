import { useRef } from "react";
import s from "./ProgramSlider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Button } from "../../Buttons/Button";
import LefttBtn from "../../../assets/images/icon/left-btn.svg";
import rightBtn from "../../../assets/images/icon/right-btn.svg";
import beforeImg from "../../../assets/images/png/imagSlayd.png";
import btnSlide from "../../../assets/images/icon/btnSale.svg";
import a from "../../../assets/images/png/a.jpeg"
import b from "../../../assets/images/png/b.jpeg"
import c from "../../../assets/images/png/c.jpeg"
import d from "../../../assets/images/png/d.jpeg"
import i from "../../../assets/images/png/a.jpeg"
// import 'swiper.css'
const slidesData = [
  { id: 1, img: beforeImg },
  { id: 2, img: a },
  { id: 3, img: b },
  { id: 4, img: c },
  { id: 5, img: d },
  { id: 6, img: i },
  { id: 7, img: b },
  { id: 8, img: c },
  { id: 9, img: d },
];

export const ProgramSlider = () => {
  const swiperRef = useRef<any>(null);

  const goPrev = () => swiperRef.current?.slidePrev();
  const goNext = () => swiperRef.current?.slideNext();

  return (
    <div className={s.RW_Slider}>
      <div className={s.btn}>
        <Button variant="primary" onClick={goPrev}>
          <img src={LefttBtn} alt="prev" />
        </Button>

        <Button variant="primary" onClick={goNext}>
          <img src={rightBtn} alt="next" />
        </Button>
      </div>

      <Swiper
        slidesPerView={2}      
        centeredSlides={true}    
        spaceBetween={30}
        loop={true}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {slidesData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={s.SliderItem}>
              <img src={slide.img} alt="before" />

            <div className={s.sale}>
              <h5>Каждый понедельник</h5>
              <div className={s.sModulo}>
                <p>-20%</p> <div className={s.Line}></div>
                <span>на все<p> процедуры</p></span>
              </div>
              <button>Подробнее <img src={btnSlide} alt="btn" /> </button>
            </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
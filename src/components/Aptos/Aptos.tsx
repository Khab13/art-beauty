import "./Aptos.css";
import { useRef, useState } from "react";

import aptosImgGirlM from "../../assets/images/png/aptos-img-1.png";
import aptosImgTextM from "../../assets/images/png/aptos-img-2.png";
import aptosImgGirlD from "../../assets/images/png/aptos-img-3.png";
import aptosImgTextD from "../../assets/images/png/aptos-img-4.png";
import aptosLine from "../../assets/images/png/aptos-line.png";

import aptosDotted from "../../assets/images/png/aptos-dotted-d.png";

import biologiaImg1M from "../../assets/images/png/biologia-img-1.png";
import biologiaImg2M from "../../assets/images/png/biologia-img-2.png";
import biologiaImg3D from "../../assets/images/png/biologia-img-3.png";
import biologiaImg4D from "../../assets/images/png/biologia-img-4.png";
import biologiaQ from "../../assets/images/png/biologia-q.png";

import biologiaSomeText from "../../assets/images/png/biologia-img-some-text.png";
import biologiaEllipse from "../../assets/images/png/biologia-ellipse.png";
import biologiaSmallDotted from "../../assets/images/png/biologia-small-dotted.png";

import video from "../../assets/video/Реклама Косметика Unna.mp4";
import videoPlay from "../../assets/images/svg/video-play.svg";
import videoPoster from "../../assets/images/png/video-poster-m.png";
import videoVideoD from "../../assets/images/png/video-video-d.png";

export const Aptos = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showButton, setShowButton] = useState(true);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      console.log("▶️ Видео запущено");
    } else {
      video.pause();
      console.log("⏸ Видео на паузе");
    }

    setShowButton((prev) => !prev);
  };

  const handleButtonClick = (e: any) => {
    e.stopPropagation();
  };

  return (
    <section className="aptos">
      <img src={aptosLine} alt="line" className="aptos-line" />
      <div className="atpos-niti-row">
        <img src={aptosDotted} alt="" className="aptosDotted" />
        <div className="aptos-block">
          <img
            src={aptosImgGirlM}
            alt="girl-img"
            className="aptos-block-img-2"
          />
          <img
            src={aptosImgTextM}
            alt="text-img"
            className="aptos-block-img-1"
          />

          <img
            src={aptosImgGirlD}
            alt="girl-img"
            className="aptos-block-img-4"
          />

          <img
            src={aptosImgTextD}
            alt="text-img"
            className="aptos-block-img-3"
          />
          <div className="aptos-color"></div>
        </div>

        <div className="aptos-desc">
          <h2>Нити</h2>
          <h2>APTOS.</h2>
          <p>безоперационная подтяжка лица</p>
          <p>
            Нитевой лифтинг с помощью нитей APTOS – уникальная методика
            безоперационной подтяжки лица, результат от которой можно сравнить с
            пластической операцией.
          </p>
          <p>
            Методика позволяет за 1 визит к косметологу стереть с лица около 10
            лет!
          </p>

          <p>
            Нитевой лифтинг, в отличие от операции, не требует многомесячной
            реабилитации, проходит безболезненно и результат можно оценить
            моментально.
          </p>
        </div>
      </div>

      <div className="biogolia">
        <img src={biologiaEllipse} alt="Ellipse" className="biologiaEllipse" />
        <div className="biologia-img-desc">
          <div className="biologia-images">
            <img src={biologiaImg1M} alt="girl" className="biologia-img-1" />
            <img src={biologiaImg2M} alt="girl" className="biologia-img-2" />
            <img src={biologiaImg3D} alt="girl" className="biologia-img-3" />
            <img src={biologiaImg4D} alt="girl" className="biologia-img-4" />
            <img
              src={biologiaSomeText}
              alt="some-text"
              className="biologia-some-tex"
            />

            <img
              src={biologiaSmallDotted}
              alt="small-dotted"
              className="biologiaSmallDotted"
            />
          </div>

          <div className="biologia-text">
            <img src={biologiaQ} alt="quote" className="biologia-q" />
            <p>
              Аптос изготавливаются из биологически совместимого с живыми
              тканями капролака, который обладает способностью
              самоликвидироваться и без остатка выводиться из человеческого
              организма в течение года.
            </p>
          </div>
        </div>
        <div className="biologia-subtext">
          <div className="biologia-subtext-item item-1">
            <p>
              Сходство с иными мезонитями заключается в процедуре вживления под
              кожу.
            </p>
            <p>
              Она происходит следующим образом — нить протягивают при помощи
              тончайшей иглы и канюли, которая позволяет произвести расслоение
              тканей, не повреждая их.
            </p>
          </div>
          <div className="biologia-subtext-item item-2">
            <p>
              Кардинальное отличие Aptos от прочей подобной продукции —
              уникальный состав нитей, он включает L-молочную кислоту, которая
              создает весьма ценный добавочный эффект — запускает в тканях
              активный процесс естественной регенерации, тем самым стимулируя их
              самоомоложение.
            </p>
          </div>
        </div>
      </div>

      <div className="video">
        <div className="video-wrapper">
          <div className="video-clip">
            <div className="videot-download-wr">
              <video
                ref={videoRef}
                onClick={handleVideoClick}
                src={video}
                poster={videoPoster}
                className="video-download"
                muted
              ></video>

              {showButton && (
                <button onClick={handleButtonClick} className="video-button">
                  <img src={videoPlay} alt="play" />
                </button>
              )}
            </div>
            <img src={videoVideoD} alt="videoImg" className="video-video"/>
            <div className="video-clip-color"></div>
          </div>

          <div className="video-desc">
            <h2>
              <span>Как проходит</span> <span>процедура?</span>{" "}
            </h2>

            <div className="video-desc-list">
              <div className="video-desc-item">
                <p>01</p>

                <div className="video-desc-item-block">
                  <p>Знакомство и анализ</p>
                  <p>
                    Врач оценивает состояние кожи пациента. Согласовывает с
                    пациентом количество нитей и тип установки.
                  </p>
                </div>
              </div>
              <div className="video-desc-item">
                <p>02</p>

                <div className="video-desc-item-block">
                  <p>Разметка</p>
                  <p>
                    На определенные места врач наносит линии разметки, по
                    которым должны крепиться нити.
                  </p>
                </div>
              </div>
              <div className="video-desc-item">
                <p>03</p>

                <div className="video-desc-item-block">
                  <p>Анестезия</p>
                  <p>
                    По желанию пациента процедура проводится под местной
                    анестезией (применяется обезболивающий препарат).
                  </p>
                </div>
              </div>
              <div className="video-desc-item">
                <p>04</p>

                <div className="video-desc-item-block">
                  <p>Установка</p>
                  <p>
                    Врач делает точечные проколы по размеченным линиям и через
                    них с помощью канюли (атравматическая игла-проводник),
                    вводятся нити Аптос.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="video-during">
          <div className="video-link">
            <p>
              <span>Ознакомиться со списком</span>
              <span>Противопоказания к процедуре</span>
            </p>

            <div className="video-procedur">
              <div className="vider-procedur-item">
                <p>Продолжительность процедуры:</p>
                <p>30-40 минут</p>
              </div>
              <div className="vider-procedur-item">
                <p>Препараты:</p>
                <p>инновационные нити APTOS</p>
              </div>
              <div className="vider-procedur-item">
                <p>Эффект наступает:</p>
                <p>после первой процедуры</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

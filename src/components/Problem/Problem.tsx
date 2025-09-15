import "./Problem.css";

import problemImg from "../../assets/images/png/problem-img.png";
import problemImg2 from "../../assets/images/png/problem-img2.png";
import problemDottedM from "../../assets/images/png/problem-dotted-m.png";
import problemDottedDesktop from "../../assets/images/png/problem-dotted-d.png";

import problemItemSmall from "../../assets/images/svg/problem-item-small.svg";
import problemItemOval from "../../assets/images/svg/problem-item-oval.svg";
import problemItemLips from "../../assets/images/svg/problem-item-lips.svg";
import problemItemSecond from "../../assets/images/svg/problem-item-second.svg";
import problemItemBrown from "../../assets/images/svg/problem-item-brow.svg";
import problemItemFace from "../../assets/images/svg/problem-item-face.svg";

import problemSign from "../../assets/images/png/problem-sign-m.png";
import problemDesktop from "../../assets/images/png/problem-sign-d.png";
import problemImgDesktop from "../../assets/images/png/problem-img-d.png";
import problemImg2Desktop from "../../assets/images/png/problem-img2-d.png";

import problemLine from "../../assets/images/png/problem-line.png";

export const Problem = () => {
  return (
    <section className="problem">
      <img src={problemLine} alt="Line" className="problem-line" />
      <div className="problem-block">
        <img src={problemImg} alt="girl" className="problem-img1" />
        <img src={problemImg2} alt="text" className="problem-img2" />
        <img src={problemImgDesktop} alt="text" className="problem-img3" />
        <img src={problemImg2Desktop} alt="text" className="problem-img4" />
        <div className="problem-color"></div>
      </div>

      <div className="problem-type">
        <div className="problem-type-desc">
          <img
            src={problemDottedM}
            alt="dotted-img"
            className="problem-dotted"
          />
          <img
            src={problemDottedDesktop}
            alt="dotted-img"
            className="problem-dotted-2"
          />
          <h2>какие</h2>
          <h2>проблемы</h2>
          <p>решает процедура</p>
        </div>

        <div className="problem-type-list">
          <div className="problem-list-block">
            <div className="problem-list-item">
              <img src={problemItemSmall} alt="img-face" />
              <p>Мелкие и глубокие морщины</p>
            </div>
            <div className="problem-list-item">
              <img src={problemItemOval} alt="img-face" />
              <p>Обвисание кожи и нечеткий овал</p>
            </div>
            <div className="problem-list-item">
              <img src={problemItemLips} alt="img-face" />
              <p>Носогубные складки</p>
            </div>
          </div>

          <div className="problem-list-block">
            <div className="problem-list-item">
              <img src={problemItemSecond} alt="img-face" />
              <p>Наличие брылей и второго подбородка</p>
            </div>
            <div className="problem-list-item">
              <img src={problemItemBrown} alt="img-face" />
              <p>Опущение кончиков губ и бровей</p>
            </div>
            <div className="problem-list-item">
              <img src={problemItemFace} alt="img-face" />
              <p>Ассиметрия лица</p>
            </div>
          </div>
        </div>
        <button className="problem-type-btn">
          <img src={problemSign} alt="Sign-up" />
          <img src={problemDesktop} alt="Sign-up" />
        </button>
      </div>
    </section>
  );
};

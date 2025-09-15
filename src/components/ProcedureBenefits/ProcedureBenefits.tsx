import s from "./ProcedureBenefits.module.css";
import { Card } from "./Card/Card";
import { CardArtB } from "./CardArtB/CardArtB";
import { ResultSlider } from "../Slider/ResultSlider/ResultSlider";
import { TourSlide } from "../Slider/TourSlide/TourSlide";
import { Button } from "../Buttons/Button";
import { ProgramSlider } from "../Slider/ProgramSlider/ProgramSlider";
import doshed from "../../assets/images/svg/doshed.svg";
import ooo from "../../assets/images/svg/ooooo.svg";
import rightStrel from "../../assets/images/icon/rightStrel.svg";
import titelImg from "../../assets/images/svg/Ellipse.svg";
import vector from "../../assets/images/svg/Vector.png";
import model from "../../assets/images/png/model.png";
import brown from "../../assets/images/icon/Brows.svg";
import priseImg from "../../assets/images/png/prise_img.png";
import art1 from "../../assets/images/png/Art1.png"
import art2 from "../../assets/images/png/Art3.png"
import art3 from "../../assets/images/png/Art2.png"
import LeftImg from "../../assets/images/png/left.png"
import RightImg from "../../assets/images/png/right.png"

export const ProcedureBenefits = () => {
  const List: string[] = [
    "Шечно-скуловая",
    "Носогубные складки",
    "Брыли",
    "Складки на шее",
    "Морщины на лбу",
  ];
  return (
    <>
      <section className={s.SectionProcedureBenefits}>
        <div className="container">
          <div className={s.ProcedureBenefits}>
            <div className={s.PB_title}>
              <h1>Преимущества процедуры</h1>
            </div>

            <Card />

            <div className={s.PB_resultWork}>
              <img src="" alt="" className={s.RW_dottedImg} />
              <ResultSlider />
              <div className={s.RW_About}>
                <h1 className={s.A_Title}>Примеры </h1>
                <p className={s.A_Work}>работ </p>
                <p className={s.A_Text}>
                  Устойчивый результат, гладкая кожа от <span>4х до 5 лет</span>
                </p>
                <Button title="Записаться" variant="secondary">
                  <img src={ooo} alt=" " />
                  <img src={rightStrel} alt="" />
                </Button>
              </div>
              <img src={doshed} alt="soshed" className={s.doshed} />
            </div>

            <div className={s.PB_SpetProgram}>
              <div className={s.PB_title}>
                <h1>Специальное предложение</h1>
                <img src={titelImg} alt="img" />
              </div>

              <ProgramSlider />
            </div>
          </div>
        </div>
      </section>

      <section className={s.priseList}>
        <div className="container">
          <div className={s.mainPL}>
            <div className={s.PListText}>
              <h1>Прайс лист на услуги</h1>
              <div className={s.brov}>
                <div></div>
                <p>Брови</p>
              </div>

              <div className={s.scrolLeft}>
                <div className={s.prises}>
                  <p>Процедура выполняется всего 1 раз, курс не нужен</p>
                  <div className={s.blockPrise}>
                    <img src={vector} alt="vector" />
                    <span> 46 900 ₽</span>
                  </div>
                </div>
                <ul>
                  {List.map((item, index) => {
                    return <li key={index}>{item}</li>;
                  })}
                </ul>
              </div>
              <Button title="Записаться" variant="secondary">
                <img src={ooo} alt=" " />
                <img src={rightStrel} alt="" />
              </Button>
            </div>
            <div className={s.PLImg}>
              <div className={s.imgBlock}>
                <img src={model} alt="" />
              </div>
              <div className={s.bottomImg}></div>
              <img src={brown} alt="" className={s.browns} />
            </div>
          </div>
        </div>
      </section>

      <section className={s.aksiya}>
        <div className={s.aboutA}>
          <div className={s.aboutAT}>
            <h3>акция</h3>
            <p className={s.p}>
              Нитевой лифтинг Aptos - радикальное омоложение без операции!
            </p>
            <div className={s.priseA}>
              <p>46 900 ₽</p> <s>46 900 ₽</s>
            </div>

            <div className={s.from}>
              <input type="text" placeholder="ваш телефон" />
              <button type="submit">записаться со скидкой</button>
            </div>
            <div className={s.time}>
              <p className={s.timeP}>акция ЗАКОНЧИТЬСЯ ЧЕРЕЗ</p>
              <div className={s.timeTime}>
                <div className={s.element}>
                  <p>6</p>
                  <p>дней</p>
                </div>

                <div className={s.dot}>
                  <div></div>
                  <div></div>
                </div>

                <div className={s.element}>
                  <p>3</p>
                  <p>часов</p>
                </div>

                <div className={s.dot}>
                  <div></div>
                  <div></div>
                </div>

                <div className={s.element}>
                  <p>13</p>
                  <p>минут</p>
                </div>

                <div className={s.dot}>
                  <div></div>
                  <div></div>
                </div>

                <div className={s.element}>
                  <p>34</p>
                  <p>секунд</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={s.imgA}>
          <div className={s.titleImg}>
            <h1>акция Специальная цена до 5 декабря</h1>
            <img src={priseImg} alt="" />
          </div>
        </div>
      </section>

      <section className={s.ArtBeautys}>
        <div className="container">
          <div className={s.ArtBeauty}>
            <div className={s.PB_title}>
              <h1>Преимущества </h1>
              <h1>нитевого лифтинга в Art Beauty</h1>
            </div>
            <CardArtB />

            <div className={s.itemAtr}>
              <div className={s.item}>
                <div className={s.PB_title}>
                  <h1>Наша команда </h1>
                  <img src={titelImg} alt="ooo" />
                </div>
                <div className={s.itemImg}>
                  <img src={art1} alt="Art"/>
        
                </div>
                  <h2>ВРАЧ ДЕРМАТО- ВЕНЕРОЛОГ</h2>
              </div>

              <div className={s.item2}>
                <div className={s.PB_title}>
                </div>
                <div className={s.itemImg}>
                  <img src={art2} alt="Art2"/>
                  <h2>ВРАЧ косметолог</h2>
        
                </div>
                  
              </div>

               <div className={s.item3}>
                <div className={s.PB_title}>
                </div>
                <div className={s.itemImg}>
                  <img src={art3} alt="Art2"/>
                  <h2>ВРАЧ косметолог</h2>
        
                </div>
                  
              </div>


            </div>
            
            <div className={s.tourClinik}>
                 <div className={s.PB_title}>
                  <h1>Тур по нашей</h1>
                  <h1> клинике</h1>
                </div>
                <div className={s.tours}>
                  <div className={s.tour1}>
                    <img src={LeftImg} alt="left" />

                  </div>
                      <TourSlide />
                   

                  <div className={s.tour2}>
                    <div className={s.kabinet}>
                      <div></div>
                      <ul>
                        <li>Кабинеты</li>
                         <li>Кабинеты</li>
                          <li>Зал ожидания</li>
                      </ul>
                    </div>
                    <img src={RightImg} alt="right" />
                  </div>

                </div>

                
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

import s from "./CardArtB.module.css";
import fastes from "../../../assets/images/icon/secyurity.svg";
import narkoz from "../../../assets/images/icon/head.svg";
import fais from "../../../assets/images/icon/live.svg";
import eais from "../../../assets/images/icon/texnologi.svg";
import soft from "../../../assets/images/icon/soft.svg";
import fast2 from "../../../assets/images/icon/fastes2.svg";

interface CardItems {
  id: number;
  imgs: string;
  title: string;
  text: string;
}
export const CardArtB = () => {
  const CardItem: CardItems[] = [
    {
      id: 1,
      imgs: fastes,
      title: "Безопасно",
      text: "Одобрено FDA, доказано клиническими исследованиями",
    },
    {
      id: 2,
      imgs: narkoz,
      title: "Передовые технологии",
      text: "Авторские методики и уникальные разработки",
    },
    {
      id: 3,
      imgs: fais,
      title: "Индивидуальный подход",
      text: "Подберем нужные именно вам нити Aptos",
    },
    {
      id: 4,
      imgs: eais,
      title: "Опыт",
      text: "На рынке косметологических услуг более 10 лет, у каждого врача более 100 проведенных процедур",
    },
        {
      id: 5,
      imgs: soft,
      title: "Комфортно",
      text: "Не требует длительной реабилитации, подходит для любого типа кожи",
    },

        {
      id: 6,
      imgs: fast2,
      title: "Быстро",
      text: "Процедура занимает от 20 до 60 минут. Повторение через 4 - 5 лет",
    },
  ];

  return (
    <div className={s.PB_cards}>
      {CardItem.map((item, index) => {
        return (
          <div className={s.cardItem} key={index}>
            <img src={item.imgs} alt="img" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        );
      })}
    </div>
  );
};

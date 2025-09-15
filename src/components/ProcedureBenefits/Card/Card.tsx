import s from "./Card.module.css";
import fastes from "../../../assets/images/icon/fastes.svg";
import narkoz from "../../../assets/images/icon/narkoz.svg";
import fais from "../../../assets/images/icon/fais.svg";
import eais from "../../../assets/images/icon/eais.svg";

interface CardItems {
  id: number;
  imgs: string;
  title: string;
  text: string;
}
export const Card = () => {
  const CardItem: CardItems[] = [
    {
      id: 1,
      imgs: fastes,
      title: "Скорость",
      text: "Введение нитей редко длится более получаса, а потому уже вскоре вы получите заветный эффект.",
    },
    {
      id: 2,
      imgs: narkoz,
      title: "Не нужен наркоз",
      text: "Достаточно местной анестезии, что существенно сокращает всевозможные риски, связанные с мощными анестетиками.",
    },
    {
      id: 3,
      imgs: fais,
      title: "Нет вредя для здоровья",
      text: "Введение нитей абсолютно безопасно. Процедура не несет существенной нагрузки на организм.",
    },
    {
      id: 4,
      imgs: eais,
      title: "Быстрый эффект",
      text: "Сразу после процедуры будут заметны изменения.",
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

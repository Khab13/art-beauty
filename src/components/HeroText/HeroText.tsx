import { Form } from "./Form/Form";
import "./HeroText.css";
import { Specialist } from "../Specialist/Specialist";

export const HeroText = () => {
  return (
    <div className="baner-bottom">
      <div className="left">
        <div className="header">
          <h1>Станьте моложе на 5 лет за 1 процедуру</h1>
          <p>
            Запишитесь на процедуру и получите рекомендации от Доктора
            Медицинских Наук по нитевым методикам для вашего лица бесплатно!
          </p>
        </div>
        <Form />
      </div>
      <Specialist />
    </div>
  );
};

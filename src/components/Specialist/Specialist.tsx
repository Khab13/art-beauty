import "./Specialist.css";
import specialist from "../../assets/images/png/specialist.png";
import topImg from       '../../assets/images/png/topspecialist.png';

export const Specialist = () => {
  return (
    <div className="right">
      <img src={specialist} alt="specialist-doctor" className="doctor" />
      <img src={topImg} alt="" className="img3" />
    </div>
  );
};

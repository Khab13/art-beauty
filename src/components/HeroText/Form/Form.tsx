import "./Form.css";
export const Form = () => {
  return (
    <div className="forms">
      <form>
      <input type="text" placeholder="ВАШЕ ИМЯ" />
      <input type="tel" placeholder="ВАШ ТЕЛЕФОН" />
      <button type="submit">записаться со скидкой</button>
    </form> 
    </div>
   
  );
};

import "./Header.css";
import headerLogo from "../../assets/images/png/header-logo-m.png";
import headerLogoDesctop from "../../assets/images/png/header-logo-d.png";
import headerMenu from "../../assets/images/png/header-menu.png";
import headerDotted from "../../assets/images/png/header-dotted.png";
import headerDottedDesktop from "../../assets/images/png/header-dotted-d.png";
import headerText from "../../assets/images/png/header-text.png";
import headerSign from "../../assets/images/png/header-sign.png";
import headerSignDesktop from "../../assets/images/png/header-sign-d.png";

import headerInsta from "../../assets/images/svg/header-Instagram.svg";
import headerVK from "../../assets/images/svg/header-Vk.svg";
import headerWA from "../../assets/images/svg/header-WhatsApp.svg";
import headerPhoneArrow from "../../assets/images/svg/header-phone-arrow.svg";

export const Header = () => {
  return (
    <header>
      <div className="header-dotted">
        <img src={headerDotted} alt="dotted" />
        <img src={headerDottedDesktop} alt="dotted" />
      </div>
      <div className="header-text">
        <img src={headerText} alt="text" />
      </div>
      <nav>
        <div className="container">
          <div className="navigation">
            <div className="logo">
              <div className="logo-img">
                <img src={headerLogo} alt="Logo" />
                <img src={headerLogoDesctop} alt="Logo" />
              </div>
              <div className="logo-lifting">
                Нитевой лифтинг лица в Санкт-Петербурге
              </div>
              <div className="logo-address">
                Санкт-Петербург, пр. Просвещения, д.33, корп.2
              </div>
            </div>
            <div className="menu">
              <img src={headerMenu} alt="menu" />
              <div className="menu-social">
                <div className="menu-social-media">
                  <img src={headerVK} alt="Vk" />
                  <img src={headerInsta} alt="Insta" />
                  <img src={headerWA} alt="WA" />
                </div>
                <div className="menu-call">
                  <div className="menu-call-number">
                    <a href="">+7 (921) 967-61-88</a>
                    <img src={headerPhoneArrow} alt="" />
                  </div>
                  <div className="menu-call-text">ЗАКАЗАТЬ ОБРАТНЫЙ ЗВОНОК</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="hero">
        <div className="container">
          <h1>
            Нитевой
            <span>лифтинг кожи лица и шеи</span>
          </h1>
          <p>
            Позвольте себе выглядеть моложе на <span>5 лет</span>
          </p>
          <button>
            <img src={headerSign} alt="sign-up" />
            <img src={headerSignDesktop} alt="sign-up" />
          </button>
        </div>
      </div>
    </header>
  );
};

import type { ReactNode } from "react";
import s from  './Button.module.css'

interface ButtonProps {
  children?: ReactNode;
  title?: string;
  variant?: "primary" | "secondary" ;
  onClick?: () => void;
 
}

export const Button = ({
  children,
  title,
  variant="primary",
  onClick,
}: ButtonProps) => {
    
  return (
    <button
      className={s[variant]}
      onClick={onClick}

    >
      {children}
      {title}
    </button>
  );
};

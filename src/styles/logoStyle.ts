import { createUseStyles } from "react-jss";
import { darkTheme } from "../themes";

// Define a type for the props you are passing into JSS
interface LogoStyleProps {
  color: string; // or 'dark' | 'light' 
}

export const useStyle = createUseStyles({
  logo: {
    display: "inline-block",
    color: (props: LogoStyleProps) =>
      props.color === "dark" ? darkTheme.text : darkTheme.body,
    fontFamily: "'Pacifico', cursive",
    position: "fixed",
    left: "2rem",
    zIndex: 3,
    top:'28px',
      "@media (max-width: 768px)": {
      left: "1rem",
    },
  },
});

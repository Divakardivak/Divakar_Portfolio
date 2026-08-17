import { createUseStyles } from "react-jss";
import { darkTheme, lightTheme } from "../themes";

interface SocialIconsProps {
  color: any; // 'dark' | 'light'
}

export const useStyle = createUseStyles({
  icons: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "fixed",
    bottom: 0,
    left: "2rem",
    zIndex: 3,
    // gap: "10px",
    "& > *:not(:last-child)": {
      margin: "0.5rem 0",
    },
    "@media (max-width: 768px)": {
      left: "1rem",
    },
  },
  line: {
    width: "2px",
    height: "8rem",
      backgroundColor: (props: SocialIconsProps) =>
       props.color === "dark" ? darkTheme.text : lightTheme.text,
      // background: (props: any) => (props.color ? "white" : lightTheme.text),
      "@media (max-width: 768px)": {
        background: (props: any) =>
         props.color === "dark" ? darkTheme.text : lightTheme.text,
      },
    },
  icon: {
    "& path": {
      fill: (props: SocialIconsProps) =>
         props.color === "dark" ? darkTheme.text : darkTheme.body,
    },
  },
});

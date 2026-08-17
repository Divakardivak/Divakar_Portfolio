import { createUseStyles } from "react-jss";
import { darkTheme } from "../themes";

export const useStyle = createUseStyles((theme: any) => ({
  mainContainer: {
    backgroundColor: darkTheme.body,
    color: theme.text,
    fontFamily: theme.fontFamily,
    height: "400vh",
    position: "relative",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    zIndex: 2,
    overflow: "hidden",
  },
  mainContent: {
    position: "fixed",
    top: "12rem",
    left: "calc(10rem + 15vw)",
    display: "flex",
    height: "40vh",
    color: "white",
    "@media (max-width: 768px)": {
      top: "12rem",
      left: "calc(5rem + 20vw)",
      display: "flex",
      height: "40vh",
    },
  },
  rotate: {
    display: "block",
    position: "fixed",
    right: "1rem",
    bottom: "1rem",
    width: "80px",
    height: "80px",
    zIndex: 1,
  },
}));

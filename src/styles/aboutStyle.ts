import { createUseStyles } from "react-jss";
import { darkTheme, Theme } from "../themes";

const float = {
  from: { transform: "translateY(-10px)" },
  "50%": { transform: "translateY(15px) translateX(15px)" },
  to: { transform: "translateY(-10px)" },
};

export const useStyle = createUseStyles((theme: Theme) => ({
  boxContainer: {
    backgroundColor: darkTheme.body,
    color: theme.text,
    fontFamily: theme.fontFamily,
    width: "100vw",
    height: "100vh",
    position: "relative",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    zIndex: 2,
    overflow: "hidden",
  },
  spaceMan: {
    position: "absolute",
    top: "10%",
    right: "5%",
    width: "20vw",
    animation: "$float 4s ease infinite",
    "@media (max-width: 768px)": {
      position: "absolute",
      top: "10%",
      right: "5%",
      width: "20vw",
    },
  },
  spceman: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  mainText: {
    border: "1px solid white",
    color: "white",
    padding: "2rem",
    left: "14%",
    width: "50vw",
    height: "60vh",
    zIndex: 3,
    lineHeight: "1.5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "calc(0.6rem + 1vw)",
    backdropFilter: "blur(5px)",
    position: "absolute",
    top: "12rem",
    fontFamily: "ubuntu, monospace",
    fontStyle: "italic",
    "@media (max-width: 768px)": {
      width: "calc(65vw)",
      height: "auto",
    },
  },
  "@keyframes float": float,
}));

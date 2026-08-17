import { createUseStyles } from "react-jss";

export const useStyle = createUseStyles(() => ({
  mainContainer: {
    position: "relative",
  },
  slider: {
    position: "fixed",
    top: "0",
    right: "2rem",
    display: "flex",
    jestifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transform: "translateY(-50%)",
  },
  chain: {
    transform: "rotate(135deg)",
  },
}));

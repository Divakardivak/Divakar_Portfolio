import { createUseStyles } from "react-jss";

export const useStyle = createUseStyles(() => ({
  mainContainer: {
    position: "relative",
  },
  slider: {
    position: "fixed",
    top: 0,
    right: "2rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    zIndex: 10,
    willChange: "transform",
    cursor: "pointer",
    "@media (max-width: 768px)": {
      right: "1rem",
    },
  },
  chain: {
    transform: "rotate(135deg)",
  },
}));


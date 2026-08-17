import { createUseStyles } from "react-jss";

export const useStyle = createUseStyles({
  power: {
    position: "fixed",
    top: "2rem",
    left: "50%",
    transform: "translate(-50%, 0)",
    backgroundColor: "#FCF6F4",
    padding: "0.3rem",
    borderRadius: "50%",
    border: "1px solid black",
    width: "2.5rem",
    height: "2.5rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    zIndex: 3,
    "&:hover": {
      backgroundColor: "rgba(0, 255, 0, 0.4)",
      boxShadow: "0 0 8px 6px rgba(0, 255, 0, 0.2)",
    },
    "& > *:first-child": {
      textDecoration: "none",
      color: "inherit",
    },
  },
});

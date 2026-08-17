import { createUseStyles } from "react-jss";
import { Theme } from "../themes";

export const useStyle = createUseStyles((theme: Theme) => ({
  boxContainer: {
    backgroundColor: theme.body,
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

  mainCont: {
    border: `2px solid ${theme.text}`,
    color: theme.text,
    backgroundColor: "transparent",
    padding: "2rem",
    width: "35vw",
    height: "67vh",
    zIndex: 3,
    lineHeight: 1.5,
    fontFamily: "'Ubuntu Mono', monospace",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    overflowY: "hidden",
    "@media (max-width: 768px)": {
      width: "calc(65vw)",
      height: "30rem",
    },

    "&:hover": {
      backgroundColor: " rgba(0, 0, 0, 0.7)",
      color: theme.body,

      "& $title > *": {
        fill: theme.body,
      },
    },

    "&:hover $description": {
      backgroundColor: "theme.text",
      color: theme.body,
    },
  },

  title: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    alignItems: "center",
    fontSize: "calc(1em + 1vw)",
    fontFamily: "'Ubuntu Mono', monospace",
  },

  description: {
    color: theme.text,
    fontSize: "calc(0.6em + 1vw)",
    padding: "0.5rem 0",
    fontFamily: "'Ubuntu Mono', monospace",
  },

  strong: {
    marginBottom: "1rem",
    textTransform: "uppercase",
    fontFamily: "'Ubuntu Mono', monospace",
  },

  ul: {
    marginLeft: "2rem",
  },

  para: {
    marginLeft: "2rem",
    fontFamily: "'Ubuntu Mono', monospace",
  },

  li: {
    marginLeft: "2rem",
    fontFamily: "'Ubuntu Mono', monospace",
  },
  contentDiv: {
    display: "flex",
    gap: "5rem",
    justifyContent: "center",
    alignItems: "center",
    "@media (max-width: 768px)": {
      width: "calc(65vw)",
      height: "39rem",
      display: "grid",
      overflowY: "auto",
      overflowX: "hidden",
      "&::-webkit-scrollbar": {
        display: "none", // Chrome, Safari
      },
    },
  },
}));

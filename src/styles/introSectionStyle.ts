import { createUseStyles } from "react-jss";
import { darkTheme } from "../themes";

export const useStyle = createUseStyles((theme: any) => ({
  box: {
    position: "absolute",
    left: "50%",
    right: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    height: "55vh",
    width: "65vw",
    display: "flex",
    "@media (max-width: 768px)": {
      flexDirection: "column",
    },

    background: `
          linear-gradient(
            to right,
            ${theme.body} 50%,
            ${theme.text} 50%
          ) bottom,
          linear-gradient(
            to right,
            ${theme.body} 50%,
            ${theme.text} 50%
          ) top
        `,
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 2px",

    // borderLeft: `2px solid ${theme.body}`,
    // borderRight: `2px solid ${theme.text}`,

    // borderTop: `2px solid ${theme.body}`,
    // borderBottom: `2px solid ${theme.text}`,

    zIndex: 1,
  },
  subBoxOne: {
    width: "50%",
    position: "relative",
    display: "flex",
    borderTop: `2px solid white`,
    borderLeft: `2px solid white`,
    borderBottom: `2px solid white`,
    "@media (max-width: 768px)": {
      width: "100%",
      height: "50%",
      borderBottom: "0",
      borderRight: `2px solid white`,
    },
    "& .pic": {
      position: "absolute",
      bottom: 0,
      left: "50%",
      transform: "translate(-50%, 0%)",
      width: "100%",
      height: "auto",
    },
  },
  subBoxTwo: {
    width: "50%",
    position: "relative",
    display: "flex",
    borderTop: `2px solid black`,
    borderRight: `2px solid black`,
    borderBottom: `2px solid black`,
    "@media (max-width: 768px)": {
      width: "100%",
      height: "50%",
      borderTop: "0",
      borderLeft: `2px solid black`,
    },
    "& .pic": {
      position: "absolute",
      bottom: 0,
      left: "50%",
      transform: "translate(-50%, 0%)",
      width: "100%",
      height: "auto",
      "@media (max-width: 768px)": {
        width: "50%",
      },
    },
  },
  text: {
    fontSize: "calc(1em + 1.5vw)",
    color: theme.text,
    padding: "2rem",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly",

    "& > *:last-child": {
      color: `rgba(${theme.bodyRgba}, 0.6)`,
      fontSize: "calc(0.5rem + 1.5vw)",
      fontWeight: 300,
    },
  },
  heading: (props: any) => ({
    color: props.color === "dark" ? darkTheme.text : darkTheme.body,
    fontFamily: props.theme.fontFamily,
    fontSize: "2rem",
    transition: "all 0.3s ease",
    textDecoration: "none",
    cursor: "pointer",
  }),
 
}));

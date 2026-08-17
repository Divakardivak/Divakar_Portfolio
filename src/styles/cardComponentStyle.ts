import { createUseStyles } from "react-jss";
import { darkTheme, lightTheme } from "../themes";

export const useStyle = createUseStyles(() => ({
  mainContainer: {
    position: "relative",
    width: "22rem",
    height: "50vh",
    perspective: "1000px",
    borderRadius: "0px 50px",
    padding: "1.5rem 2rem",
    marginRight: "6rem",
    border: `1px solid ${darkTheme.body}`,
    "&:hover $theCard": {
      transform: "rotateY(180deg)",
    },
  },
  theCard: {
    position: "relative",
    width: "100%",
    height: "100%",
    transformStyle: "preserve-3d",
    transition: "transform 0.6s ease",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  cardFace: {
    width: "22rem",
    height: "50vh",
    backgroundColor: `${darkTheme.text}`,
    color: `${darkTheme.body}`,
    padding: "1.5rem 2rem",
    marginRight: "8rem",
    borderRadius: "0 50px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    border: `1px solid ${darkTheme.body}`,
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "black",
      color: `white`,
      border: `1px solid ${darkTheme.text}`,
    },
    "&:hover $link": {
      backgroundColor: `${darkTheme.text}`,
      color: `${darkTheme.body}`,
    },
    "&:hover $tags": {
      borderTop: `2px solid ${lightTheme.body}`,
    },
    "&:hover $git": {
      fill: `${darkTheme.text}`,
    },
    "@media (max-width: 768px)": {
      height: "45vh",
      width: "270px",
    },
    position: "absolute",

    backfaceVisibility: "hidden",

    alignItems: "center",

    boxSizing: "border-box",
  },
  theFront: {
    backgroundColor: `${darkTheme.text}`,
    color: `${darkTheme.body}`,
  },
  theBack: {
    backgroundColor: `black`,
    color: `white`,
    transform: "rotateY(180deg)",
    border: `1px solid ${darkTheme.text}`,
  },
  title: {
    fontSize: "calc(1rem + 0.5vw)",
  },
  description: {
    fontSize: "calc(0.8rem + 0.3vw)",
    fontFamily: "karla, sans-serif",
    fontWeight: "500",
    width: "100%",
    height: "auto",
  },
  tags: {
    borderTop: `2px solid white`,
    paddingTop: "0.5rem",
    display: "flex",
    flexWrap: "wrap",
    width: "100%",
  },
  tag: {
    marginRight: "1rem",
    fontSize: "calc(0.8rem + 0.3vw)",
  },
  footer: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  link: {
    backgroundColor: `white`,
    color: `black`,
    textDecoration: "none",
    padding: "0.5rem calc(2rem + 2vw)",
    borderRadius: "0 0 0 50px",
    fontSize: "calc(1rem + 0.5vw)",
  },
  gitLink: {
    color: "inherit",
    textDecoration: "none",
  },
  icon: {
    width: "24px",
    height: "24px",
    fill: "white",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    // borderRadius: "6px",
  },
}));

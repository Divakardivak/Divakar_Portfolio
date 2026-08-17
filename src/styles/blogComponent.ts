import { createUseStyles } from "react-jss";

export const useStyle = createUseStyles((theme: any) => ({
  mainContainer: {
    width: "calc(10rem + 15vw)",
    textDecoration: "none",
    height: "25rem",
    padding: "1rem",
    color: theme.text,
    border: `2px solid ${theme.text}`,
    backdropFilter: "blur(2px)",
    boxshadpow: "0 0 1rem rgba(0,0,0,0.2)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    zIndex: "5",
    "&:hover": {
      color: theme.body,
      backgroundColor: theme.text,
      transition: "all 0.3s ease",
    },
    "@media (max-width: 768px)": {
      width: "calc(65vw)",
      height:'25rem'
    },
  },
  imageContainer: {
    width: "100%",
    height: "60%",
    backgroundSize: "cover",
    border: "1px solid transparent",
  },
  imageStyle: {
    width: "100%",
    height: "100%",
    objectFit: "fit",
  },
  titleDiv: {
    color: "inherit",
    padding: "0.5rem 0",
    paddingTop: "1rem",
    fontFamily: "karla,sans-serif",
    fontWeight: "700",
    borderBottom: `1px solid ${theme.text}`,
  },
  hashTags: {
    padding: "0.5rem 0",
    display: "flex",
    flexWrap: "wrap",
  },
  tags: {
    paddingRight: "0.5rem",
  },
  date: {
    padding: "0.5rem 0",
  },
}));

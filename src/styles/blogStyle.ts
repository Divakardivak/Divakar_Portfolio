import { createUseStyles } from "react-jss";
import logo from "../assets/Images/patrick-tomasso-Oaqk7qqNh_c-unsplash.jpg";

export const useStyle = createUseStyles(() => ({
  mainContainer: {
    backgroundImage: () => `url(${logo})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    backgroundPosition: "center",
  },
  container: {
    backgroundColor: "rgba(252,246,244,0.8)",
    width: "100%",
    height: "auto",
    position: "relative",
    paddingBottom: "5rem",
  },
  centerCont: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "10rem",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(calc(10rem + 15vw), 1fr))",
    gridGap: "calc(1rem + 2vw)",
    "@media (max-width: 768px)": {
      gridTemplateColumns: "1fr",
    },
  },
  anchor:{
      "@media (max-width: 768px)": {
      display: "none",
    },
  }
}));

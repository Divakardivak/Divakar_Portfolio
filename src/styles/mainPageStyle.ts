import { createUseStyles } from "react-jss";
import { lightTheme } from "../themes";

interface DarkDivProps {
  click: boolean;
}
interface ThemeProps {
  theme: {
    text: string;
    body?: string;
  };
}

export const rotate = {
  from: { transform: "rotate(0deg)" },
  to: { transform: "rotate(360deg)" },
};

export const useStyle = createUseStyles({
  mainContainer: {
    width: "100vw",
    height: "100vh",
    position: "relative",
    overflow: "hidden",
    background: "rgb(252,246,244)",
  },
  container: {
    padding: "2rem",
  },
  darkDiv: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: "50%",
    width: (props: DarkDivProps) => (props.click ? "50%" : "0%"),
    height: (props: DarkDivProps) => (props.click ? "100%" : "0%"),
    zIndex: 1,
    backgroundColor: "#000",
    transition: "height 0.5s ease, width 1s ease 0.5s",
    "@media (max-width: 768px)": {
      width: (props: DarkDivProps) => (props.click ? "100%" : "0%"),
      height: (props: DarkDivProps) => (props.click ? "50%" : "0%"),
      right: 0,
      transition: "height 0.5s ease",
    },
  },
  center: (props) => ({
    position: "absolute",
    top: props.click ? "85%" : "50%",
    left: props.click ? "92%" : "50%",
    transform: "translate(-50%, -50%)",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 1s ease",
    "& > :last-child": {
      display: props.click ? "none" : "inline-block",
      paddingTop: "1rem",
    },
    "& > :first-child": {
      animation: `$rotate 1.5s linear infinite`,
    },
    "@media (max-width: 768px)": {
      left: props.click ? "85%" : "50%",
    },
  }),
  "@keyframes rotate": {
    "0%": {
      transform: "rotate(0deg)",
    },
    "100%": {
      transform: "rotate(360deg)",
    },
  },
  blogContainer: ({
    click,
    theme,
  }: {
    click: boolean;
    theme: { text: string; body: string };
  }) => ({
    color: click ? theme.body : theme.text,

    position: "absolute",
    transform: "rotate(90deg) translate(-50%, -50%)",
    top: "50%",
    right: "calc(1rem + 2vw)",
    textDecoration: "none",
    zIndex: 1,
    cursor: "pointer",
    "@media (max-width: 768px)": {
      top: "40%",
    },
  }),
  contact: ({ theme }: ThemeProps) => ({
    color: theme.text,
    position: "absolute",
    top: "2rem",
    right: "calc(1rem + 2vw)",
    textDecoration: "none",
    zIndex: 1,
    cursor: "pointer",
  }),
  workContainer: ({
    click,
    theme,
  }: {
    click: boolean;
    theme: { text: string; body: string };
  }) => ({
    color: click ? theme.body : theme.text,
    position: "absolute",
    transform: "translate(-50%, -50%) rotate(-90deg)",
    top: "40%",
    left: "calc(1rem + 2vw)",
    textDecoration: "none",
    zIndex: 1,
    cursor: "pointer",
  }),
  bottonContainer: ({
    click,
    theme,
  }: {
    click: boolean;
    theme: { text: string; body: string };
  }) => ({
    color: click ? theme.body : theme.text,
    position: "absolute",
    bottom: "1rem",
    left: 0,
    right: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-evenly",
  }),
  about: {
    color: (props: { theme: { text: string } }) => props.theme.text,
    textDecoration: "none",
    zIndex: 1,
    cursor: "pointer",
  },
  skills: {
    color: (props: { theme: { text: string } }) => props.theme.text,
    textDecoration: "none",
    zIndex: 1,
    cursor: "pointer",
  },
  heading: {
    color: (props: { theme: { text: string } }) => props.theme.text,
  },

  rightSideTxt: {
    // color: lightTheme.text,
    //  color: (props: { theme: { text: string } }) => props.theme.text,
    color: (props: { click: boolean; theme: { body: string; text: string } }) =>
      props.click ? props.theme.body : props.theme.text,
    "@media (max-width: 768px)": {
      // color: darkTheme.text,
      color: (props: { theme: { text: string } }) => props.theme.text,
    },
  },
  bottomSideTxt: {
    color: lightTheme.text,
  },
  aboutText: {
    // color: darkTheme.text,
     color: (props: { theme: { text: string } }) => props.theme.text,
    // color: (props: { click: boolean; theme: { body: string; text: string } }) =>
    //   props.click ? props.theme.body : props.theme.text,
    "@media (max-width: 768px)": {
      // color: lightTheme.text,
      color: (props: {
        click: boolean;
        theme: { body: string; text: string };
      }) => (props.click ? props.theme.body : props.theme.text),
    },
  },
  svg: {
    width: (props: DarkDivProps) => (props.click ? 120 : 200),
    height: (props: DarkDivProps) => (props.click ? 120 : 200),
    "@media (max-width: 768px)": {
      width: (props: DarkDivProps) => (props.click ? 60 : 200),
      height: (props: DarkDivProps) => (props.click ? 60 : 200),
    },
  },
});

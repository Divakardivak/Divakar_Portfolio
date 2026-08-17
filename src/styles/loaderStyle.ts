import { createUseStyles } from "react-jss";

export const useStyle = createUseStyles({
    spinner: {
        width: '50px',
        height: '50px',
        border: '5px solid #eee',
        borderRadius: '50%',
        animation: '$spin 1s linear infinite' /* Light grey */
    },
    "@keyframes spin": {
        to: {
            transform: 'rotate(360deg)'
        }
    },
     center: () => ({
    position: "absolute",
    top: "50%",
    left: "50%",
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
      display:"inline-block",
      paddingTop: "1rem",
    },
    "& > :first-child": {
      animation: `$rotate 1.5s linear infinite`,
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
});
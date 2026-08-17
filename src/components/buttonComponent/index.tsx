// Home Button
import { useStyle } from "../../styles/buttonStyle";
import { LeftArrow } from "../allSvgComponent";
import { NavLink } from "react-router-dom";

const PowerButton = () => {
  const classes = useStyle();
  return (
    <div className={classes.power}>
      <NavLink to="/">
        {/* <PowerBtn height={28} width={28} fill="currentColor" /> */}
         <LeftArrow width={32} height={32} fill="black" />
      </NavLink>
    </div>
  );
};

export default PowerButton;

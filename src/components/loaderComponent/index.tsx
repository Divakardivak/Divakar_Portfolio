import { useStyle } from "../../styles/loaderStyle";
import { YinYang } from "../allSvgComponent";

const LoaderComponent = () => {
  const classes = useStyle();
  return (
    <div>
      <div className={classes.center}>
        <YinYang height={200} width={200} fill="currentcolor" />
        <span>Loading. . .</span>
      </div>
    </div>
  );
};

export default LoaderComponent;

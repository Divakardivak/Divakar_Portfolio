import { useEffect, useRef } from "react";
import { useStyle } from "../../styles/anchorStyle";
import { Link } from "../../components/allSvgComponent/index";
import { Anchor } from "../allSvgComponent";

interface AnchorComponentProps {
  className?: string;
}

const AnchorComponent: React.FC<AnchorComponentProps> = ({ className }) => {
  const classes = useStyle();
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.pageYOffset;
      const windowSize = window.innerHeight;
      const bodyHeight = document.body.offsetHeight;

      const scrollPercent = scrollPosition / (bodyHeight - windowSize);
      const clampedPercent = Math.max(0, Math.min(1, scrollPercent));

      if (ref.current) {
        const sliderHeight = (ref.current as HTMLElement).offsetHeight;
        // Shift up by (sliderHeight - 70) at the top so only the 70px Anchor shows.
        const translateY = -(sliderHeight - 70) * (1 - clampedPercent);
        (ref.current as HTMLElement).style.transform = `translateY(${translateY}px)`;
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={`${classes.mainContainer} ${className ? className : ""}`}>
      <div ref={ref} className={classes.slider}>
        {[...Array(25)].map((_x, id) => {
          return (
            // chain link
            <Link
              key={id}
              width={25}
              height={25}
              fill="currentColor"
              className={classes.chain}
              to={""}
            />
          );
        })}
        {/* chain logo */}
        <Anchor fill="currentColor" width={70} height={70} />
      </div>
    </div>
  );
};

export default AnchorComponent;

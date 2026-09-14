import React, { useEffect, useRef, useState } from "react";
import { useStyle } from "../../styles/anchorStyle";
import { Link } from "../../components/allSvgComponent/index";
import { Anchor } from "../allSvgComponent";

interface AnchorComponentProps {
  className?: string;
}

const AnchorComponent: React.FC<AnchorComponentProps> = ({ className }) => {
  const classes = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const [linksCount, setLinksCount] = useState(35);

  // Dynamically calculate how many chain links are needed for the current screen height
  useEffect(() => {
    const updateLinksCount = () => {
      const count = Math.max(30, Math.ceil(window.innerHeight / 15) + 5);
      setLinksCount(count);
    };

    updateLinksCount();
    window.addEventListener("resize", updateLinksCount);
    return () => window.removeEventListener("resize", updateLinksCount);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const scrollPosition =
        window.pageYOffset || document.documentElement.scrollTop || 0;
      const windowHeight = window.innerHeight;
      const totalDocHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight,
        document.body.clientHeight,
        document.documentElement.clientHeight
      );

      const maxScroll = totalDocHeight - windowHeight;
      const scrollPercent = maxScroll > 0 ? scrollPosition / maxScroll : 0;
      const clampedPercent = Math.max(0, Math.min(1, scrollPercent));

      const sliderElement = ref.current;
      const sliderHeight = sliderElement.offsetHeight;
      const anchorHeight = 70;
      const bottomPadding = 20; // Keeps anchor clearly visible above the bottom edge
      const topPadding = 0; // Starts right at the top

      // Total available distance the anchor icon can travel down the viewport:
      // - At 0% scroll: top of anchor is at topPadding (0px)
      // - At 100% scroll: top of anchor is at (windowHeight - anchorHeight - bottomPadding)
      const maxAnchorTravel = Math.max(
        0,
        windowHeight - anchorHeight - bottomPadding - topPadding
      );
      const targetAnchorTop = topPadding + clampedPercent * maxAnchorTravel;

      // The anchor is at offset (sliderHeight - anchorHeight) inside the slider element.
      // Since slider is positioned at top: 0, we translate it so the anchor lands at targetAnchorTop:
      const translateY = -(sliderHeight - anchorHeight) + targetAnchorTop;

      sliderElement.style.transform = `translateY(${translateY}px)`;
    };

    handleScroll();
    const timer = setTimeout(handleScroll, 50);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [linksCount]);

  // Click on anchor to smoothly scroll back to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={`${classes.mainContainer} ${className ? className : ""}`}>
      <div
        ref={ref}
        className={classes.slider}
        onClick={scrollToTop}
        title="Scroll to top"
      >
        {[...Array(linksCount)].map((_x, id) => {
          return (
            <Link
              key={id}
              width={25}
              height={25}
              fill="currentColor"
              className={classes.chain}
            />
          );
        })}
        {/* chain anchor */}
        <Anchor fill="currentColor" width={70} height={70} />
      </div>
    </div>
  );
};

export default AnchorComponent;


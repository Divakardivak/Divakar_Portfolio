import { useEffect, useRef } from "react";
import { Work } from "../../../data/WorkData";
import { useStyle } from "../../../styles/workStyle";
import PowerButton from "../../buttonComponent";
import CardComponent from "../../cardComponent";
import LogoComponent from "../../logoComponent";
import SocialIcons from "../socialIcons";
import { YinYang } from "../../allSvgComponent";
import { darkTheme } from "../../../themes";

const WorkPage = () => {
  const classes = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const yingYang = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let element = ref.current;

    const rotate = () => {
      if (element) {
        element.style.transform = `translateX(${-window.pageYOffset +100}px)`;
        if (yingYang.current) {
          console.log('offset', window.pageYOffset);
          yingYang.current.style.transform =
            `rotate(` + -window.pageYOffset + `deg)`;
        }
      }
    };

    window.addEventListener("scroll", rotate);
    return () => window.removeEventListener("scroll", rotate);
  });
  return (
    <div className={classes.mainContainer}>
      <PowerButton />
      <LogoComponent theme={"dark"} />
      <SocialIcons theme={"dark"} />
         <h1
          style={{
            color: "rgba(252, 246, 244, 0.2)",
            fontSize: "calc(5rem + 5vw)",
            position: "fixed",
            top: "5%",
            right: "20%",
          }}
        >
          Work
        </h1>
             <h1
          style={{
            color: "rgba(252, 246, 244, 0.2)",
            fontSize: "calc(5rem + 5vw)",
            position: "fixed",
            top: "75%",
            right: "8%",
          }}
        >
          Swipe . .
        </h1>
      <div ref={ref} className={classes.mainContent}>
        {Work.map((work:any,index:number) => (
          <CardComponent key={work.id} data={work} index={index} />
        ))}
      </div>
      <div ref={yingYang} className={classes.rotate}>
        <YinYang height={80} width={80} fill={darkTheme.text} />
      </div>
    </div>
  );
};

export default WorkPage;

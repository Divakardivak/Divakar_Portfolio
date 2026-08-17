import LogoComponent from "../../logoComponent";
import SocialIcons from "../socialIcons";
import PowerButton from "../../buttonComponent";
import { useStyle } from "../../../styles/aboutStyle";
import ParticlesBackground from "../../pages/particalDot/ParticlesBackground";
import spceman from "../../../assets/Images/spaceman.png";

{
  /* main container */
}
const AboutPage = () => {
  const classes = useStyle();
  return (
    <>
      <div className={classes.boxContainer}>
        <PowerButton />
        <LogoComponent theme={"dark"} />
        <SocialIcons theme={"dark"} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            zIndex: -1,
          }}
        >
          <ParticlesBackground />
        </div>
        <h1
          style={{
            color: "rgba(252, 246, 244, 0.2)",
            fontSize: "calc(4rem + 5vw)",
            position: "absolute",
            top: "10%",
            left: "5%",
          }}
        >
          ABOUT
        </h1>
        <div className={classes.spaceMan}>
          <img width={"100%"} height={"100%"} src={spceman} alt="" />
        </div>
        <div className={classes.mainText}>
          Frontend Developer with 1 year of experience building responsive and
          scalable web applications using React.js, TypeScript, and Figma.
          Skilled in translating UI/UX designs into interactive, high
          performance interfaces. Passionate about creating seamless user
          experiences and collaborating with cross-functional teams
        </div>
      </div>
    </>
  );
};

export default AboutPage;

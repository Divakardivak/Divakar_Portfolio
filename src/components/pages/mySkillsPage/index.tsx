import { ThemeProvider } from "react-jss";
import { lightTheme } from "../../../themes";
import { useStyle } from "../../../styles/skillsStyle";
import { Design, Develope } from "../../allSvgComponent";
import LogoComponent from "../../logoComponent";
import SocialIcons from "../socialIcons";
import PowerButton from "../../buttonComponent";
import ParticlesBackground from "../../partical/ParticlesBackground";

const MySkillsPage = () => {
  const classes = useStyle();
  return (
    <ThemeProvider theme={lightTheme}>
      {/* main container */}
      <div className={classes.boxContainer}>
        <PowerButton />
        <LogoComponent theme={"light"} />
        <SocialIcons theme={"light"} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            zIndex: -1, // Lower than content
          }}
        >
          <ParticlesBackground />
        </div>
        <h1
          style={{
            color: "rgba(0, 0, 0, 0.2)",
            fontSize: "calc(4rem + 5vw)",
            position: "absolute",
            top: "78%",
            right: "30%",
          }}
        >
          Skills
        </h1>
        {/* left side contents */}
        <div className={classes.contentDiv}>
          <div className={classes.mainCont}>
            <div className={classes.title}>
              <Develope width={40} height={40} />
              <div>Frontend Developer</div>
            </div>
            <div className={classes.description}>
              I build responsive web apps using React.js and TypeScript.
            </div>
            <div className={classes.description}>
              <strong className={classes.strong}>Skills</strong>
              <p className={classes.para}>
                Html, Css, Js, React, Redux, Sass, Bootstrap, Tailwind, Firebase
                etc.
              </p>
            </div>
            <div className={classes.description}>
              <strong className={classes.strong}>Tools</strong>
              <p className={classes.para}>VScode, Github, Codepen etc.</p>
            </div>
          </div>
          {/* right side contents */}

          <div className={classes.mainCont}>
            <div className={classes.title}>
              <Design width={40} height={40} />
              <div>Designer</div>
            </div>
            <div className={classes.description}>
              I love to create design which speaks, Keep it clean, minimal and
              simple.
            </div>
            <div className={classes.description}>
              <strong className={classes.strong}>I like to design</strong>
              <ul className={classes.ul}>
                <li className={classes.li}>Web Design</li>
                <li className={classes.li}>Moble Apps</li>
              </ul>
            </div>
            <div className={classes.description}>
              <strong className={classes.strong}>Tools</strong>
              <ul className={classes.ul}>
                <li className={classes.li}>Figma</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default MySkillsPage;

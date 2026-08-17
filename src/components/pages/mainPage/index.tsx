import { useState } from "react";
import { useStyle } from "../../../styles/mainPageStyle";
import PowerButton from "../../buttonComponent";
import LogoComponent from "../../logoComponent";
import SocialIcons from "../socialIcons";
import { YinYang } from "../../allSvgComponent";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { darkTheme, lightTheme } from "../../../themes";
import IntroSection from "./introSection";

export interface UseStyleProps {
  theme: {
    body: string;
    text: string;
    fontFamily: string;
    bodyRgba: string;
    textRgba: string;
  };
}

const MainPage = () => {
  const [click, setClick] = useState<any>(false);
  const theme = click ? darkTheme : lightTheme;
  const classes = useStyle({ click, theme });
  return (
    <div className={classes.mainContainer}>
      <div className={classes.container}>
        <PowerButton />
        <LogoComponent theme={click ? "dark" : "light"} />
        <SocialIcons theme={click ? "dark" : "light"} />
        <div className={classes.darkDiv}></div>
        {/* center clickme svg  */}
        <div className={classes.center}>
          <YinYang
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch((err) => {
                  console.error(
                    "Error attempting to enable full-screen mode:",
                    err
                  );
                });
              } else {
                document.documentElement.requestFullscreen();
              }
              setClick(!click);
            }}
            className={classes.svg}
          
            fill="currentcolor"
          />
          <span>Click me</span>
        </div>
        {/* mail details  */}
        <a
          className={classes.contact}
          target="_blank"
          href="mailto:divakardivakar9965@gmail.com"
          rel="noopener noreferrer"
        >
          <motion.h2
            className={classes.rightSideTxt}
            initial={{
              y: -200,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            animate={{
              y: 0,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            say hi..
          </motion.h2>
        </a>
        {/* blog contents */}
        <NavLink className={classes.blogContainer} to="/blog">
          <motion.h2
            className={classes.rightSideTxt}
            initial={{
              y: -200,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            animate={{
              y: 0,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Blog
          </motion.h2>
        </NavLink>
        {/* work contents */}
        <NavLink className={classes.workContainer} onClick={click} to="/work">
          <motion.h2
            className={classes.heading}
            initial={{
              y: -200,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            animate={{
              y: 0,
              transition: { type: "spring", duration: 1.5, delay: 1 },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Work
          </motion.h2>
        </NavLink>
        {/* bottom about and skills contents */}
        <div className={classes.bottonContainer}>
          <NavLink className={classes.about} onClick={click} to="/about">
            <motion.h2
              className={classes.aboutText}
              initial={{
                y: 200,
                transition: { type: "spring", duration: 1.5, delay: 1 },
              }}
              animate={{
                y: 0,
                transition: { type: "spring", duration: 1.5, delay: 1 },
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              About
            </motion.h2>
          </NavLink>

          <NavLink className={classes.skills} to="/skills">
            <motion.h2
              className={classes.bottomSideTxt}
              initial={{
                y: 200,
                transition: { type: "spring", duration: 1.5, delay: 1 },
              }}
              animate={{
                y: 0,
                transition: { type: "spring", duration: 1.5, delay: 1 },
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Skills
            </motion.h2>
          </NavLink>
        </div>
      </div>
      {click ? <IntroSection click={click} /> : null}
    </div>
  );
};

export default MainPage;

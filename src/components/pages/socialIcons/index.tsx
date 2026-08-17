import { NavLink } from "react-router-dom";
import { Facebook, Github, Twitter, YouTube } from "../../allSvgComponent";
import { useStyle } from "../../../styles/socialIconStyles";
import { motion } from "framer-motion";
import { darkTheme } from "../../../themes";
interface SocialIconsProps {
  theme: any; // 'dark' | 'light'
}

// animations
const item = {
  initial: {
    height: 0,
  },
  animate: {
    height: "8rem",
  },
  transition: { type: "spring", duration: 1.5, delay: 1 },
};

const SocialIcons = (props: SocialIconsProps) => {
  const classes = useStyle({ color: props.theme });

  return (
    <div className={classes.icons}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1.5, 1] }}
        transition={{ type: "keyframes", duration: 1, delay: 1.2 }}
      >
        <a
          href="https://github.com/Divakardivak"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "inherit" }}
        >
          <Github
            width={25}
            height={25}
            fill={props.theme === "dark" ? darkTheme.text : darkTheme.body}
          />
        </a>
      </motion.div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1.5, 1] }}
        transition={{ type: "keyframes", duration: 1, delay: 1.2 }}
      >
        <NavLink
          style={{ color: "inherit" }}
          target="_blank"
          to={{ pathname: "https://github.com/Divakardivak" }}
        >
          <Twitter
            width={25}
            height={25}
            // fill={props.theme  ? lightTheme.text : lightTheme.body}
            fill={props.theme === "dark" ? darkTheme.text : darkTheme.body}
            // className={classes.icon}
          />
        </NavLink>
      </motion.div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1.5, 1] }}
        transition={{ type: "keyframes", duration: 1, delay: 1.4 }}
      >
        <NavLink
          style={{ color: "inherit" }}
          target="_blank"
          to={{ pathname: "https://github.com/Divakardivak" }}
        >
          <Facebook
            width={25}
            height={25}
            // className={classes.icon}
            // fill={props.theme  ? lightTheme.text : lightTheme.body}
            fill={props.theme === "dark" ? darkTheme.text : darkTheme.body}
          />
        </NavLink>
      </motion.div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1.5, 1] }}
        transition={{ type: "keyframes", duration: 1, delay: 1.6 }}
      >
        <NavLink
          style={{ color: "inherit" }}
          target="_blank"
          to={{ pathname: "https://github.com/Divakardivak" }}
        >
          <YouTube
            width={25}
            height={25}
            fill={props.theme === "dark" ? darkTheme.text : darkTheme.body}
            // className={classes.icon}
          />
        </NavLink>
      </motion.div>

      <motion.div variants={item} initial="initial" animate="animate">
        <div className={classes.line}></div>
      </motion.div>
    </div>
  );
};

export default SocialIcons;

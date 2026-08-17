import Me from "../../../../assets/Images/profile-img.png";
import { motion } from "framer-motion";
import { useStyle } from "../../../../styles/introSectionStyle";
import { darkTheme, lightTheme } from "../../../../themes";

// Define props type
interface IntroSectionProps {
  click: boolean;
}
const IntroSection = ({ click }: IntroSectionProps) => {
  const theme = click ? darkTheme : lightTheme;
  const classes = useStyle({theme});
  return (
    <motion.div
      className={classes.box}
      initial={{ height: 0 }}
      animate={{ height: "55vh" }}
      transition={{ type: "spring", duration: 2, delay: 1 }}
    >
      <div className={classes.subBoxOne} >
        <div className={classes.text}>
          <h1>Hi,</h1>
          <h3>I'am Divakar</h3>
          <h6>A Front-end Developer @Weblings</h6>
        </div>
      </div>
      <div className={classes.subBoxTwo}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <img className="pic" src={Me} alt="profile pic" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default IntroSection;

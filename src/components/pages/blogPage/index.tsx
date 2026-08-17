import { motion } from "framer-motion";
import { Blogs } from "../../../data/BlogData";
import { useStyle } from "../../../styles/blogStyle";
import AnchorComponent from "../../anchor";
import BlogComponent from "../../blogComponent";
import PowerButton from "../../buttonComponent";
import LogoComponent from "../../logoComponent";
import SocialIcons from "../socialIcons";

// Animation variants with custom delay based on index
const item = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  show: () => ({
    scale: 1,
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      duration: 0.5,
    },
  }),
};

const BlogPage = () => {
  const classes = useStyle();
  return (
    <div className={classes.mainContainer}>
      <div className={classes.container}>
        <PowerButton />
        <LogoComponent theme={"light"} />
        <SocialIcons theme={"light"} />
        <AnchorComponent className={classes.anchor} />
        <h1
          style={{
            color: "rgba(0, 0, 0, 0.2)",
            fontSize: "calc(5rem + 5vw)",
            position: "fixed",
            top: "10%",
            left: "5%",
            zIndex: 0,
          }}
        >
          FEATURES
        </h1>
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <div className={classes.centerCont}>
            <div className={classes.gridContainer}>
              {Blogs.map((blog) => (
                <BlogComponent key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPage;

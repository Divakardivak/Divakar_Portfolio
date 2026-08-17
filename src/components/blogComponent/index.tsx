import React from "react";
import { useStyle } from "../../styles/blogComponent";
import { motion } from "framer-motion";

interface BlogComponentProps {
  blog: any;
}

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

const BlogComponent: React.FC<BlogComponentProps> = ({ blog }) => {
  const classes = useStyle();
  return (
    <motion.div variants={item}>
      <div className={classes.mainContainer}>
        <div className={classes.imageContainer}>
          <img className={classes.imageStyle} src={blog.imgSrc} alt="" />
        </div>
        <div className={classes.titleDiv}>{blog.name}</div>
        <div className={classes.hashTags}>
          {blog.tags.map((tag: string, index: number) => (
            <span className={classes.tags} key={index}>
              #{tag}
            </span>
          ))}
        </div>
        <div className={classes.date}>{blog.date}</div>
      </div>
    </motion.div>
  );
};

export default BlogComponent;

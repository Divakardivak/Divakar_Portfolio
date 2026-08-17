import { useStyle } from "../../styles/cardComponentStyle";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CardComponentProps {
  data: any;
  index: number; // Add index prop for staggering
}

// Animation variants with custom delay based on index
const item = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  show: (index: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 30,
      delay: index * 0.6, // Stagger delay based on index
      duration: 0.9,
    },
  }),
};

const CardComponent: React.FC<CardComponentProps> = ({ data, index }) => {
  const classes = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true, // Only animate once
    amount: 0.2, // Animate when 20% of card is visible
  });

  // Sample data for the card
  const cardData = {
    name: "Project Name",
    description:
      "This is a sample project description that demonstrates the flip card functionality.",
    tags: ["React", "JSS", "Animation"],
    demo: "https://example.com",
    github: "https://github.com",
  };

  return (
    <motion.div
      ref={ref}
      className={classes.mainContainer}
      variants={item}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      custom={index}
    >
      <div className={classes.theCard}>
        {/* Front of the card */}
        <div className={`${classes.cardFace} ${classes.theFront}`}>
          <h3 className={classes.title}>{data.name}</h3>
          <p className={classes.description}>{data.description}</p>
        </div>

        {/* Back of the card */}
        <div className={`${classes.cardFace} ${classes.theBack}`}>
          <div className={classes.description}>
            <img className={classes.image} src={data.img} alt="Logo" />
          </div>
          <div className={classes.tags}>
            {data.tags.map((tag: string, tagIndex: number) => (
              <span className={classes.tag} key={tagIndex}>
                #{tag}
              </span>
            ))}
          </div>
          <div className={classes.footer}>
            <a
              href={cardData.demo}
              className={classes.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit
            </a>
            <a
              href={cardData.github}
              className={classes.gitLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className={classes.icon} viewBox="0 0 24 24">
                <path d="M12 0.296997C5.37 0.296997 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.296997 12 0.296997Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CardComponent;

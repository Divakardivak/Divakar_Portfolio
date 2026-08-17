import { useStyle } from "../../styles/logoStyle";

const LogoComponent = (props: any) => {
  const classes = useStyle({ color: props.theme }); // pass color here
  return (
    <div className={classes.logo}>
     <h1>DK</h1> 
    </div>
  );
};

export default LogoComponent;

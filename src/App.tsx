import "./App.css";
import { ThemeProvider } from "react-jss";
import Navigations from "./routes";
import { lightTheme } from "./themes";
import { useEffect, useState } from "react";
import LoaderComponent from "./components/loaderComponent";

function App() {
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setLoading(false);
    },2000);
    return()=> clearTimeout(timer);
  },[])
  return (
    <ThemeProvider theme={lightTheme}>
      {loading ? <LoaderComponent/> : <Navigations />}
    </ThemeProvider>
  );
}

export default App;

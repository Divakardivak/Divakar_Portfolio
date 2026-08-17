import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import MainPage from "../components/pages/mainPage";
import AboutPage from "../components/pages/aboutPage";
import MySkillsPage from "../components/pages/mySkillsPage";
import BlogPage from "../components/pages/blogPage";
import WorkPage from "../components/pages/workPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<MySkillsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/work" element={<WorkPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;

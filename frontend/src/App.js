import { useState, useCallback } from "react";
import "@/App.css";
import SplashPage from "@/components/SplashPage";
import GuideLayout from "@/components/GuideLayout";

function App() {
  const [showGuide, setShowGuide] = useState(false);

  const handleEnter = useCallback(() => {
    setShowGuide(true);
  }, []);

  if (!showGuide) {
    return <SplashPage onEnter={handleEnter} />;
  }

  return <GuideLayout />;
}

export default App;

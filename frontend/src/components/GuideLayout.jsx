import { useState, useRef, useCallback, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import MobileMenu from "@/components/MobileMenu";
import ReadingProgress from "@/components/ReadingProgress";
import ContentArea from "@/components/ContentArea";

export default function GuideLayout() {
  const [activeSection, setActiveSection] = useState(1);
  const [mobileOpen, setMobileOpen] = useState(false);
  const contentRef = useRef(null);

  const handleSectionChange = useCallback((sectionNum) => {
    setActiveSection(sectionNum);
    setMobileOpen(false);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <div className="guide-layout" data-testid="guide-layout">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      <MobileMenu
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        isOpen={mobileOpen}
        onToggle={() => setMobileOpen((v) => !v)}
      />
      <div className="content-area" ref={contentRef} data-testid="content-area">
        <ReadingProgress />
        <ContentArea
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />
      </div>
    </div>
  );
}

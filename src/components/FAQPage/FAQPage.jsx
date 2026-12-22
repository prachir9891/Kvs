import React from "react";
import { RecoveryHeader, RecoveryFooter } from "../Recovery/SiteChrome.jsx";
import BackToTop from "../BackToTop.jsx";
import FaqHomeOne from "../HomeOne/FaqHomeOne.jsx" 





export default function FAQPage() {

  return (
    <>
            <RecoveryHeader />
            <main className="recovery-inner">
<FaqHomeOne />
    

      </main>
            <RecoveryFooter />
      <BackToTop />
    </>
  );
}

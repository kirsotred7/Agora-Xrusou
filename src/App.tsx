import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PricesProvider } from "@/lib/prices";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import PricesPage from "@/pages/PricesPage";
import ItemPage from "@/pages/ItemPage";
import HowWeMeasure from "@/pages/HowWeMeasure";
import FaqPage from "@/pages/FaqPage";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import NotFound from "@/pages/NotFound";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <PricesProvider>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/times" element={<PricesPage />} />
          <Route path="/agorazoume/:slug" element={<ItemPage />} />
          {/* Η online εκτίμηση καταργήθηκε: παλιοί σύνδεσμοι πάνε στην αρχική */}
          <Route path="/ektimisi" element={<Navigate to="/" replace />} />
          <Route path="/pos-metrame" element={<HowWeMeasure />} />
          <Route path="/syxnes-erotiseis" element={<FaqPage />} />
          <Route path="/epikoinonia" element={<Contact />} />
          <Route path="/aporrito" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </PricesProvider>
  );
}

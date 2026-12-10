import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SeoMetadata } from "@/components/seo-metadata";
import { ServiceDetailPage } from "@/pages/service-detail-page";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SeoMetadata />
    <ServiceDetailPage />
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SeoMetadata } from "@/components/seo-metadata";
import { ServicePage } from "@/components/service-page";
import { requireService } from "@/content/services";

const slug = window.location.pathname.split("/").pop()?.replace(/\.html$/, "") ?? "";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SeoMetadata />
    <ServicePage service={requireService(slug)} />
  </StrictMode>,
);

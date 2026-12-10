import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { afterAll, it } from "vitest";

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true, hmr: false },
});

afterAll(async () => {
  await vite.close();
});

const { requireService } = await vite.ssrLoadModule("/src/content/services.tsx");
const { ServicePage } = await vite.ssrLoadModule("/src/components/service-page.tsx");
const { SiteHeader } = await vite.ssrLoadModule("/src/components/site-header.tsx");
const { AgentsSection } = await vite.ssrLoadModule("/src/components/agents-section.tsx");

const pages = [
  {
    slug: "answer-engine-optimization",
    href: "/answer-engine-optimization.html",
    title: "Make your expertise easy to answer",
    detail: "A practical AEO foundation",
  },
  {
    slug: "generative-engine-optimization",
    href: "/generative-engine-optimization.html",
    title: "Give generative search a source worth citing",
    detail: "A grounded GEO approach",
  },
  {
    slug: "paid-advertising",
    href: "/paid-advertising.html",
    title: "Put your budget where intent is",
    detail: "Campaigns we support",
  },
];

for (const page of pages) {
  it(`renders the ${page.slug} page and its navigation destination`, () => {
    const markup = renderToStaticMarkup(
      createElement(ServicePage, { service: requireService(page.slug) }),
    );
    const textContent = markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

    assert.ok(textContent.includes(page.title));
    assert.ok(textContent.includes(page.detail));
    assert.ok(markup.includes(`href="${page.href}"`));
  });
}

it("keeps the Digital marketing submenu collapsed by default", () => {
  const markup = renderToStaticMarkup(createElement(SiteHeader));

  assert.match(markup, /aria-expanded="false" aria-controls="digital-marketing-submenu"/);
  assert.match(markup, /id="digital-marketing-submenu" hidden=""/);
  assert.match(markup, /aria-expanded="false" aria-controls="mobile-digital-marketing-submenu"/);
  assert.match(markup, /id="mobile-digital-marketing-submenu" hidden=""/);
  assert.ok(markup.includes('href="/content-marketing.html"'));
});

it("uses LinkedIn Ads as a connected source", () => {
  const markup = renderToStaticMarkup(
    createElement(AgentsSection, { label: "Generative Search Strategy" }),
  );

  assert.match(markup, /class="feed-rows"/);
  assert.match(markup, /LinkedIn Ads/);
  assert.doesNotMatch(markup, /Google Drive/);
});

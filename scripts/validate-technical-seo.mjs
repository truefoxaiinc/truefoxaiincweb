// Read-only checks against a local Next.js instance or the public site.
// Run: node scripts/validate-technical-seo.mjs http://localhost:3000
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const canonical = "https://truefoxaiinc.com";
const required = [
  "/", "/services", "/kitchener", "/kochi", "/ai-smart-security",
  "/custom-ai-ml", "/research-development", "/blog/ai-cctv-security"
];
let failed = false;
async function request(path, options = {}) {
  const res = await fetch(base + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(20_000),
    ...options
  });
  return { res, body: await res.text() };
}
function report(name, pass, data = {}) {
  console.log(JSON.stringify({ name, ...data, result: pass ? "PASS" : "FAIL" }));
  failed ||= !pass;
}
try {
  const robots = await request("/robots.txt");
  const robotText = robots.body;
  report("robots", robots.res.status === 200 &&
    robotText.includes("Sitemap: " + canonical + "/sitemap.xml") &&
    /User-agent:\s*\*/i.test(robotText) &&
    /Disallow:\s*\/api\//i.test(robotText), {
      status: robots.res.status, sitemapDirective: robotText.includes(canonical + "/sitemap.xml")
    });
  const sitemap = await request("/sitemap.xml");
  const locs = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const requiredUrls = required.map(path => canonical + (path === "/" ? "" : path));
  const missing = requiredUrls.filter(url => !locs.includes(url));
  const foreign = locs.filter(url => !url.startsWith(canonical + "/") && url !== canonical);
  const duplicates = locs.filter((url, idx) => locs.indexOf(url) !== idx);
  const slashVariants = locs.filter(url => url !== canonical && new URL(url).pathname.endsWith("/"));
  report("sitemap", sitemap.res.status === 200 && locs.length > 0 &&
    !missing.length && !foreign.length && !duplicates.length && !slashVariants.length, {
      status: sitemap.res.status, entries: locs.length, missing, foreign, duplicates, slashVariants
    });
  // Redirected variants are normally excluded from Google's index; this is expected.
  for (const [source, target] of [
    ["/about-us/", "/about"], ["/contact-us/", "/contact"],
    ["/services/", "/services"],
    ["/blog/how-to-deploy-ai-in-business-1/", "/blog/how-to-deploy-ai-in-business"],
    ["/blog/how-to-deploy-ai-in-business-1", "/blog/how-to-deploy-ai-in-business"],
    ["/request-quote-1/", "/request-quote"],
    ["/request-quote-1", "/request-quote"],
    ["/blog/enterprise-rag-private-ai-approved-knowledge-3/", "/blog/enterprise-rag-private-ai-approved-knowledge"],
    ["/blog/enterprise-rag-private-ai-approved-knowledge-3", "/blog/enterprise-rag-private-ai-approved-knowledge"],
    ["/iot-edge-ai-5/", "/iot-edge-ai"],
    ["/iot-edge-ai-5", "/iot-edge-ai"],
    ["/research-development-1/", "/research-development"],
    ["/research-development-1", "/research-development"]
  ]) {
    const { res } = await request(source);
    const destination = res.headers.get("location") || "";
    const url = destination ? new URL(destination, base) : null;
    report("redirect " + source, [301, 308].includes(res.status) &&
      url?.origin === new URL(base).origin && url.pathname === target, { status: res.status, destination });
  }
  for (const path of [
    "/kitchener", "/ai-smart-security", "/custom-ai-ml",
    "/blog/how-to-deploy-ai-in-business",
    "/request-quote",
    "/blog/enterprise-rag-private-ai-approved-knowledge",
    "/iot-edge-ai",
    "/research-development"
  ]) {
    const { res, body } = await request(path);
    const url = canonical + path;
    report("page " + path, res.status === 200 &&
      body.includes('<link rel="canonical" href="' + url + '"') &&
      !/<meta[^>]+name="robots"[^>]*noindex/i.test(body), { status: res.status });
  }
  // Verify the commercial SEO changes on the dedicated AI Smart Security page.
  {
    const { res, body } = await request("/ai-smart-security");
    const url = canonical + "/ai-smart-security";
    const expectedTitle = "AI CCTV Software Development & Video Analytics | Truefox AI";
    const expectedHeading = "AI CCTV Software Development & Intelligent Video Analytics";
    const expectedDescription = "Custom AI CCTV software development and video analytics for businesses in India and Canada. Explore camera integration, monitoring and pilot assessment.";
    const textContent = value => value.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "")
      .replace(/&amp;|&#38;|&#x26;/gi, "&").replace(/\s+/g, " ").trim();
    const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const main = markup.match(/<main\b[^>]*\bid="main-content"[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "";
    const titles = [...markup.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
    const headings = [...main.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const titleMatches = titles.length === 1 && textContent(titles[0][1]) === expectedTitle;
    const headingMatches = headings.length === 1 && textContent(headings[0][1]) === expectedHeading;
    const descriptionMatches = markup.includes('<meta name="description" content="' + expectedDescription + '"');
    const visibleText = textContent(main);
    const introMatches = visibleText.includes("Truefox AI develops custom AI CCTV software and intelligent video analytics solutions for businesses in India and Canada.") &&
      visibleText.includes("Each engagement begins with a feasibility assessment");
    const anchors = [...main.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const requiredLinks = ["/kochi", "/kitchener", "/request-quote"];
    const missingLinks = requiredLinks.filter(path => !anchors.some(([, href]) => href === path));
    const assessmentCta = anchors.some(([, href, label]) => href === "/request-quote" && textContent(label) === "Request project assessment");
    const nodes = [...body.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap(match => {
        const value = JSON.parse(match[1]);
        return Array.isArray(value) ? value : Array.isArray(value["@graph"]) ? value["@graph"] : [value];
      });
    const services = nodes.filter(node => node["@type"] === "Service" && node["@id"] === url + "#service");
    const service = services[0];
    const webpage = nodes.find(node => node["@type"] === "WebPage" && node["@id"] === url + "#webpage");
    const serviceMatches = services.length === 1 && service.name === "AI CCTV Video Analytics and Smart Security Services" &&
      service.url === url && service.description === expectedDescription && service.provider?.["@id"] === canonical + "/#organization" &&
      ["Canada", "India"].every(country => Array.isArray(service.areaServed) && service.areaServed.includes(country)) &&
      webpage?.name === expectedHeading && webpage.mainEntity?.["@id"] === url + "#service";
    const faq = nodes.find(node => node["@type"] === "FAQPage" && node["@id"] === url + "#faq");
    const faqPreserved = Array.isArray(faq?.mainEntity) && faq.mainEntity.length === 6 &&
      faq.mainEntity.every(question => visibleText.includes(question.name) && visibleText.includes(question.acceptedAnswer?.text || "\u0000"));
    const breadcrumbPreserved = nodes.some(node => node["@type"] === "BreadcrumbList" && node["@id"] === url + "#breadcrumb");
    const noProduct = !nodes.some(node => node["@type"] === "Product");
    report("ai smart security commercial seo", res.status === 200 && titleMatches && headingMatches && descriptionMatches &&
      introMatches && !missingLinks.length && assessmentCta && serviceMatches && faqPreserved && breadcrumbPreserved && noProduct, {
        status: res.status, titleMatches, headingMatches, descriptionMatches, introMatches, missingLinks, assessmentCta,
        serviceMatches, faqPreserved, breadcrumbPreserved, noProduct
      });
  }
  // Verify the published Product offer and its matching visible disclosure.
  {
    const { res, body } = await request("/attention-minder");
    const productUrl = canonical + "/attention-minder";
    const storeUrl = "https://apps.apple.com/in/app/attention-minder/id6760615839";
    const disclosure = "Free download on the App Store (India). In-app purchases are available.";
    const nodes = [...body.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap((match) => {
        const value = JSON.parse(match[1]);
        return Array.isArray(value) ? value : Array.isArray(value["@graph"]) ? value["@graph"] : [value];
      });
    const products = nodes.filter((node) => node["@type"] === "Product");
    const product = products.find((node) => node["@id"] === productUrl + "#product");
    const offer = product?.offers;
    const imagePath = "/images/products/attention-minder-app-icon.png";
    const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const imageMatches = product?.image === canonical + imagePath;
    const visibleImage = [...markup.matchAll(/<img\b[^>]*>/gi)].some(([tag]) => {
      const src = tag.match(/\bsrc="([^"]+)"/i)?.[1];
      if (!src || !/\balt="Attention Minder app icon"/i.test(tag)) return false;
      const imageUrl = new URL(src.replace(/&amp;/g, "&"), base);
      return imageUrl.origin === new URL(base).origin && (
        imageUrl.pathname === imagePath ||
        (imageUrl.pathname === "/_next/image" && imageUrl.searchParams.get("url") === imagePath)
      );
    });
    const imageResponse = await fetch(base + imagePath, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
    const imageType = imageResponse.headers.get("content-type") || "";
    const imageBytes = new Uint8Array(await imageResponse.arrayBuffer());
    const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
    const imageAccessible = imageResponse.status === 200 && /^image\/png(?:;|$)/i.test(imageType) &&
      pngSignature.every((byte, index) => imageBytes[index] === byte) &&
      !/\bnoindex\b/i.test(imageResponse.headers.get("x-robots-tag") || "");
    report("attention minder product image", imageMatches && visibleImage && imageAccessible, {
      imageMatches, visibleImage, imageStatus: imageResponse.status, imageType, imageAccessible
    });
    const visibleDisclosure = markup.includes(disclosure);
    const storeLink = markup.includes('href="' + storeUrl + '"');
    const googlePlayLink = markup.includes('href="https://play.google.com/store/apps/details?id=com.trufox.attentionminder"');
    const offerMatches = offer?.["@type"] === "Offer" && String(offer.price) === "0" &&
      offer.priceCurrency === "INR" && offer.url === storeUrl && offer.description === disclosure;
    report("attention minder product offer", res.status === 200 &&
      body.includes('<link rel="canonical" href="' + productUrl + '"') &&
      !/<meta[^>]+name="robots"[^>]*noindex/i.test(body) &&
      !/\bnoindex\b/i.test(res.headers.get("x-robots-tag") || "") &&
      products.length === 1 && product?.name === "Attention Minder" &&
      offerMatches && visibleDisclosure && storeLink && googlePlayLink, {
        status: res.status, productCount: products.length, offerMatches, visibleDisclosure, storeLink, googlePlayLink
      });
  }
  for (const path of ["/admin", "/admin/login"]) {
    const { res, body } = await request(path);
    const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(body) ||
      /<meta[^>]+content="[^"]*noindex[^"]*"[^>]+name="robots"/i.test(body) ||
      /(^|,\s*)noindex/i.test(res.headers.get("x-robots-tag") || "");
    report("admin noindex " + path, noindex, { status: res.status, noindex });
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
if (failed) process.exitCode = 1;

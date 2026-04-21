import { NextRequest } from "next/server";
import { chromium } from "playwright";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAllowedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const allowedHosts = [
      "hamrokhata.com",
      "www.hamrokhata.com",
      "rurupitambari.com",
      "www.rurupitambari.com",
      "pirokitchen.co.uk",
      "www.pirokitchen.co.uk",
      "agriroots.com.np",
      "www.agriroots.com.np",
    ];

    return (
      ["http:", "https:"].includes(parsed.protocol) &&
      allowedHosts.includes(parsed.hostname)
    );
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url || !isAllowedUrl(url)) {
    return new Response("Invalid or not allowed URL", { status: 400 });
  }

  let browser: Awaited<ReturnType<typeof chromium.launch>> | null = null;

  try {
    browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 1,
    });

    await page.route("**/*", (route) => {
      const request = route.request();
      const resourceType = request.resourceType();
      const requestUrl = request.url().toLowerCase();

      const blockedTypes = ["font", "media"];
      const blockedDomains = [
        "googletagmanager.com",
        "google-analytics.com",
        "analytics",
        "doubleclick.net",
        "facebook.net",
        "hotjar",
        "clarity",
      ];

      if (
        blockedTypes.includes(resourceType) ||
        blockedDomains.some((domain) => requestUrl.includes(domain))
      ) {
        return route.abort();
      }

      return route.continue();
    });

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 15000,
    });

    await page.waitForTimeout(1200);

    const buffer = await page.screenshot({
      type: "jpeg",
      quality: 70,
      fullPage: false,
      animations: "disabled",
    });

    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control":
          "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch (error) {
    console.error("Screenshot generation failed:", error);
    return new Response("Failed to generate screenshot", { status: 500 });
  } finally {
    if (browser) await browser.close();
  }
}
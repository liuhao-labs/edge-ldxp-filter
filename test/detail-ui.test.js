const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch (_) {
  // The extension itself has no runtime dependencies.
}

test("detail buttons work with and without source links", { skip: !chromium && "Install playwright to run browser regression checks" }, async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.platform === "win32" ? { channel: "msedge" } : {})
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const root = path.resolve(__dirname, "..");
    const items = [
      { id: 1, name: "无链接商品", status: 1, stock_count: 10, price: 5, description: '<p>第一行</p><p>第二行</p><img src=x onerror="window.detailInjected=true"><script>window.detailInjected=true</script>', child: { link: "/shop/child-product" } },
      { id: 2, name: "原站详情商品", status: 1, stock_count: 10, price: 6, link: "https://pay.ldxp.cn/shop/source-product" },
      { id: 3, name: "无说明商品", status: 1, stock_count: 10, price: 7, link: "javascript:alert(1)" },
      { id: 4, name: "仅有商品密钥", status: 1, stock_count: 10, price: 8, goods_key: "ldw866" }
    ];
    await page.route("https://wzyp.cn/**", route => {
      if (route.request().url().includes("/merchantApi/")) {
        return route.fulfill({ json: { code: 1, data: { list: items } } });
      }
      return route.fulfill({ body: "<!doctype html><html><body></body></html>", contentType: "text/html" });
    });
    for (const source of ["source_square", "apply"]) {
      await page.goto(`https://wzyp.cn/merchant/my_parent/${source}?agent_key=fixture`);
      await page.evaluate(() => {
        window.chrome = { runtime: { getURL: () => "" } };
        localStorage.setItem("auth-token", "fixture-token");
      });
      await page.addStyleTag({ content: fs.readFileSync(path.join(root, "styles.css"), "utf8") });
      await page.addScriptTag({ content: fs.readFileSync(path.join(root, "content.js"), "utf8") });
      await page.locator('[data-action="expand"]').click();
      await page.locator('[data-action="fetch"]').click();
      const buttons = page.locator('[data-action="viewDetail"]');
      await buttons.first().waitFor();
      assert.equal(await buttons.count(), 4);
      for (const width of [1080, 800, 680]) {
        await page.locator("#ldxp-edge-filter-root").evaluate((el, value) => { el.style.width = `${value}px`; }, width);
        assert.ok(await buttons.first().evaluate(el => {
          const button = el.getBoundingClientRect();
          const table = el.closest(".ldxp-table-wrap").getBoundingClientRect();
          return button.left >= table.left && button.right <= table.right;
        }), `detail button fits at ${width}px`);
      }
      await buttons.nth(0).click();
      assert.match(await page.locator(".ldxp-detail-summary").innerText(), /无链接商品/);
      assert.match(await page.locator(".ldxp-detail-description").innerText(), /第一行\n第二行/);
      assert.equal(await page.locator(".ldxp-detail-iframe, .ldxp-detail-open").count(), 0);
      assert.equal(await page.evaluate(() => window.detailInjected), undefined);
      assert.equal(await page.locator(".ldxp-detail-summary img, .ldxp-detail-summary script").count(), 0);
      await page.locator('button[data-action="detailClose"]').click();
      await buttons.nth(1).click();
      assert.equal(await page.locator(".ldxp-detail-iframe").getAttribute("src"), "https://wzyp.cn/shop/source-product");
      assert.equal(await page.locator(".ldxp-detail-open").getAttribute("href"), "https://wzyp.cn/shop/source-product");
      await page.locator('button[data-action="detailClose"]').click();
      await buttons.nth(2).click();
      assert.equal(await page.locator(".ldxp-detail-description").innerText(), "原站未返回商品说明。");
      assert.equal(await page.locator(".ldxp-detail-iframe").count(), 0);
      await page.locator('button[data-action="detailClose"]').click();
      await buttons.nth(3).click();
      assert.equal(await page.locator(".ldxp-detail-iframe").getAttribute("src"), "https://wzyp.cn/item/ldw866");
      assert.equal(await page.locator(".ldxp-detail-open").getAttribute("href"), "https://wzyp.cn/item/ldw866");
      await page.locator('button[data-action="detailClose"]').click();
    }
  } finally {
    await browser.close();
  }
});

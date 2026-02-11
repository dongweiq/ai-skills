---
name: playwright-scraper
description: Scrape dynamic JavaScript-rendered pages using Playwright headless browser. Use when web_fetch fails, scraping SPAs, crawling dynamic content, or automating browser tasks on headless Linux servers.
---

# Playwright Scraper

Scrape dynamic/JS-rendered pages on headless Linux servers.

## When to Use

- `web_fetch` returns empty or incomplete content
- Target site loads content via JavaScript (React, Vue, etc.)
- Need to interact with page (click, scroll, wait for elements)
- Sites like: 今日头条, 微博, 抖音, 淘宝, etc.

## Setup (Headless Linux)

```bash
# Install dependencies (RHEL/CentOS/OpenCloudOS)
dnf install -y xorg-x11-server-Xvfb alsa-lib atk cups-libs gtk3 libXcomposite libXdamage libXrandr mesa-libgbm nss pango

# Install Playwright
npm install playwright
npx playwright install chromium
```

## Basic Usage

```javascript
const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    await page.goto('https://example.com', { waitUntil: 'networkidle' });
    
    // Wait for dynamic content
    await page.waitForSelector('.article-list');
    
    // Extract data
    const items = await page.$$eval('.article-item', els => 
        els.map(el => ({
            title: el.querySelector('h2')?.textContent,
            link: el.querySelector('a')?.href
        }))
    );
    
    console.log(JSON.stringify(items, null, 2));
    await browser.close();
})();
```

## Common Patterns

### Wait for Content

```javascript
// Wait for selector
await page.waitForSelector('.loaded');

// Wait for network idle
await page.goto(url, { waitUntil: 'networkidle' });

// Wait for specific request
await page.waitForResponse(r => r.url().includes('/api/data'));

// Custom timeout
await page.waitForSelector('.item', { timeout: 10000 });
```

### Handle Infinite Scroll

```javascript
async function scrollToBottom(page, maxScrolls = 10) {
    for (let i = 0; i < maxScrolls; i++) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(1000);
        
        const atBottom = await page.evaluate(() => 
            window.innerHeight + window.scrollY >= document.body.scrollHeight
        );
        if (atBottom) break;
    }
}
```

### Extract with Pagination

```javascript
const allData = [];
while (true) {
    const items = await page.$$eval('.item', els => els.map(e => e.textContent));
    allData.push(...items);
    
    const nextBtn = await page.$('.next-page:not(.disabled)');
    if (!nextBtn) break;
    
    await nextBtn.click();
    await page.waitForLoadState('networkidle');
}
```

### Mobile Viewport

```javascript
const page = await browser.newPage({
    viewport: { width: 375, height: 667 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) ...'
});
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Browser won't launch | Install system deps, use `--no-sandbox` |
| Page loads empty | Use `waitUntil: 'networkidle'` or wait for specific selector |
| Timeout errors | Increase timeout, check if element exists |
| Blocked/CAPTCHA | Add delays, rotate user agents, use proxies |

## Tips

- Always use `headless: true` on servers
- Set reasonable timeouts (default 30s)
- Use `page.waitForLoadState('networkidle')` for JS-heavy sites
- Close browser in finally block to prevent leaks

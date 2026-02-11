---
name: ai-news-generator
description: Build AI-powered daily news commentary websites. Use when creating automated news sites, generating AI commentary on current events, or building daily content generation pipelines.
---

# AI News Generator

Build automated AI-powered news commentary websites with daily updates.

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│ News Source │ ──▶ │ AI Generator │ ──▶ │ Static Site │
│ (Headlines) │     │ (Commentary) │     │  (Nginx)    │
└─────────────┘     └──────────────┘     └─────────────┘
       │                   │                    │
   Cron Job           OpenClaw             JSON + HTML
   (Daily)            Session
```

## Directory Structure

```
/var/www/news-site/
├── index.html          # Homepage
├── detail.html         # Article detail page
├── archive.html        # Historical articles
├── css/style.css
├── js/app.js
├── data/
│   ├── latest.json     # Current day's articles
│   ├── 2026-02-10.json # Historical data
│   └── ...
└── scripts/
    └── generate-daily.sh
```

## Data Schema

`data/YYYY-MM-DD.json`:

```json
{
    "date": "2026-02-10",
    "articles": [
        {
            "id": "unique-slug",
            "title": "Article Title",
            "category": "tech|economy|culture|politics|society",
            "summary": "Brief 2-3 sentence summary",
            "content": "Full markdown content with ## sections",
            "image": "https://...",
            "date": "2026-02-10",
            "readTime": 5,
            "tags": ["AI", "Technology"]
        }
    ]
}
```

## OpenClaw Cron Job

Create daily generation task:

```javascript
// Add via cron tool
{
    "name": "daily-news-update",
    "schedule": {
        "kind": "cron",
        "expr": "0 6 * * *",  // 6 AM daily
        "tz": "Asia/Shanghai"
    },
    "payload": {
        "kind": "agentTurn",
        "message": "Generate today's news commentary. Search for top 5-6 news stories, write insightful commentary for each, save to /var/www/news-site/data/{date}.json and update latest.json"
    },
    "sessionTarget": "isolated"
}
```

## Frontend Implementation

### Homepage (index.html)

Key features:
- Category tabs (All, Politics, Economy, Tech, Culture)
- Hero section for top story
- Grid layout for remaining articles
- Responsive design

### App Logic (app.js)

```javascript
const App = {
    async loadData() {
        // Always load latest.json (avoids timezone issues)
        const response = await fetch('data/latest.json');
        this.data = await response.json();
        this.render();
    },
    
    render() {
        // Render hero + grid
    },
    
    goToDetail(id) {
        window.location.href = `detail.html?id=${id}`;
    }
};
```

### Detail Page

- Parse `?id=xxx` from URL
- Find article in data
- Render markdown content
- Show related articles

## Generation Prompt Template

```
Today is {date}. Search for the top 5-6 news stories in China.

For each story, generate:
1. Title: Engaging, specific headline
2. Category: tech/economy/culture/politics/society
3. Summary: 2-3 sentences
4. Content: 800-1200 word analysis with:
   - ## 事件背景
   - ## 深度分析
   - ## 行业影响
   - ## 未来展望

Output as JSON matching the schema. Save to:
- /var/www/news-site/data/{date}.json
- /var/www/news-site/data/latest.json (copy)
```

## Best Practices

1. **Timezone**: Use `latest.json` instead of date-based loading to avoid UTC issues
2. **Caching**: Set `Cache-Control: no-cache` for `/data/` in Nginx
3. **Versioning**: Add `?v=YYYYMMDD` to CSS/JS links
4. **Fallback**: Show "generating..." message if today's data missing
5. **Archive**: Keep historical JSON files for browsing past articles

---
name: visitor-counter
description: Add visitor counter to websites with IP geolocation. Use when adding visitor statistics, showing visitor count, displaying user location/IP, or building traffic analytics.
---

# Visitor Counter

Lightweight visitor counter with IP geolocation for static websites.

## Architecture

- **Backend**: Node.js + Express + geoip-lite
- **Storage**: JSON file (no database needed)
- **Features**: Visitor count, country detection, IP masking

## Quick Setup

### 1. Create API Service

```bash
mkdir -p /var/www/yoursite.com/visitor-api
cd /var/www/yoursite.com/visitor-api
npm init -y
npm install express geoip-lite
```

### 2. Create Server

Save as `server.js`:

```javascript
const express = require('express');
const fs = require('fs');
const path = require('path');
const geoip = require('geoip-lite');

const app = express();
const PORT = 3721;
const DATA_FILE = path.join(__dirname, 'visitors.json');

// Country names mapping
const countryNames = {
    'CN': '中国', 'US': '美国', 'JP': '日本', 'KR': '韩国', 'GB': '英国',
    'DE': '德国', 'FR': '法国', 'CA': '加拿大', 'AU': '澳大利亚', 'SG': '新加坡',
    'HK': '中国香港', 'TW': '中国台湾', 'RU': '俄罗斯', 'IN': '印度', 'BR': '巴西'
};

function initData() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify({ totalCount: 0, visitors: {} }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function getRealIP(req) {
    let ip = req.headers['x-real-ip'] || 
             req.headers['x-forwarded-for']?.split(',')[0].trim() || 
             req.connection.remoteAddress;
    if (ip?.startsWith('::ffff:')) ip = ip.substring(7);
    return ip;
}

// CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
});

app.get('/api/visitor', (req, res) => {
    const data = initData();
    const ip = getRealIP(req);
    const geo = geoip.lookup(ip);
    const countryCode = geo?.country || 'XX';
    const countryName = countryNames[countryCode] || countryCode;
    
    let visitorNumber, isNewVisitor = false;
    if (!data.visitors[ip]) {
        data.totalCount++;
        data.visitors[ip] = { number: data.totalCount, firstVisit: new Date().toISOString() };
        visitorNumber = data.totalCount;
        isNewVisitor = true;
        saveData(data);
    } else {
        visitorNumber = data.visitors[ip].number;
    }
    
    res.json({
        success: true,
        data: { visitorNumber, totalVisitors: data.totalCount, ip, country: countryName, isNewVisitor }
    });
});

app.listen(PORT, '127.0.0.1', () => console.log(`Visitor API on port ${PORT}`));
```

### 3. Create Systemd Service

Save as `/etc/systemd/system/visitor-api.service`:

```ini
[Unit]
Description=Visitor Counter API
After=network.target

[Service]
Type=simple
WorkingDirectory=/var/www/yoursite.com/visitor-api
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
systemctl daemon-reload
systemctl enable --now visitor-api
```

### 4. Nginx Config

Add to site config:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:3721;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
```

### 5. Frontend Integration

```html
<div id="visitor-banner"></div>
<script>
fetch('/api/visitor')
    .then(r => r.json())
    .then(d => {
        if (d.success) {
            const ip = d.data.ip.replace(/^(\d+\.\d+)\.\d+\.(\d+)$/, '$1.*.$2');
            document.getElementById('visitor-banner').innerHTML = 
                `您是第 <b>${d.data.visitorNumber}</b> 位访客，来自 <b>${d.data.country}</b>，IP: <code>${ip}</code>`;
        }
    });
</script>
```

## Customization

- **Initial count**: Edit `visitors.json` → `totalCount` field
- **Port**: Change `PORT` in server.js and nginx config
- **Add countries**: Extend `countryNames` object

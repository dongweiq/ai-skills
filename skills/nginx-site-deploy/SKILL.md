---
name: nginx-site-deploy
description: Deploy static websites to Nginx with SSL certificates. Use when deploying websites, configuring HTTPS, setting up Let's Encrypt certificates, or creating Nginx virtual hosts.
---

# Nginx Site Deploy

Deploy static websites to Nginx with automatic SSL certificate setup.

## Quick Deploy

```bash
# 1. Create site directory
mkdir -p /var/www/example.com

# 2. Copy files to site directory
cp -r ./dist/* /var/www/example.com/

# 3. Create Nginx config (see template below)

# 4. Test and reload
nginx -t && systemctl reload nginx

# 5. Get SSL certificate
certbot --nginx -d example.com --non-interactive --agree-tos -m admin@example.com
```

## Nginx Config Template

Create `/etc/nginx/conf.d/example.com.conf`:

```nginx
server {
    listen 80;
    server_name example.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    http2 on;
    server_name example.com;

    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    root /var/www/example.com;
    index index.html;

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;

    # Static assets cache (7 days)
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 7d;
        add_header Cache-Control "public, immutable";
    }

    # No cache for dynamic data
    location /data/ {
        expires -1;
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    # API proxy (optional)
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

## WebSocket Support

Add to http block in `/etc/nginx/nginx.conf`:

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    '' close;
}
```

Add to server block:

```nginx
location /ws/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $connection_upgrade;
    proxy_set_header Host $host;
    proxy_read_timeout 86400;
}
```

## Prerequisites

```bash
# Install Nginx + Certbot (RHEL/CentOS/OpenCloudOS)
dnf install -y nginx certbot python3-certbot-nginx
systemctl enable --now nginx

# Ubuntu/Debian
apt install -y nginx certbot python3-certbot-nginx
systemctl enable --now nginx
```

## Common Issues

| Issue | Solution |
|-------|----------|
| `http2` directive error | Use `http2 on;` instead of `listen 443 ssl http2;` (new syntax) |
| Certificate not found | Run certbot first with `--nginx` flag |
| 502 Bad Gateway | Check backend service is running |
| Permission denied | Check `/var/www` ownership: `chown -R nginx:nginx /var/www` |

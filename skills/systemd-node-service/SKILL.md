---
name: systemd-node-service
description: Create systemd services for Node.js applications. Use when deploying Node.js apps as system services, enabling auto-restart, or managing Node.js daemons.
---

# Systemd Node Service

Deploy Node.js applications as systemd services with auto-restart.

## Quick Setup

### 1. Create Service File

Create `/etc/systemd/system/myapp.service`:

```ini
[Unit]
Description=My Node.js Application
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/var/www/myapp
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=10
Environment=NODE_ENV=production
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
```

### 2. Enable and Start

```bash
systemctl daemon-reload
systemctl enable myapp
systemctl start myapp
systemctl status myapp
```

## Service File Options

### Basic Options

```ini
[Service]
# Run as specific user (recommended for production)
User=www-data
Group=www-data

# Working directory
WorkingDirectory=/var/www/myapp

# Start command (use absolute path to node)
ExecStart=/usr/bin/node server.js

# Or with nvm (find path with: which node)
ExecStart=/root/.nvm/versions/node/v22.22.0/bin/node server.js
```

### Restart Policies

```ini
# Restart on failure only
Restart=on-failure
RestartSec=10

# Always restart
Restart=always
RestartSec=5

# Restart with backoff
Restart=on-failure
RestartSec=10
StartLimitIntervalSec=60
StartLimitBurst=3
```

### Environment Variables

```ini
# Inline
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=DB_HOST=localhost

# From file
EnvironmentFile=/var/www/myapp/.env
```

### Resource Limits

```ini
# Memory limit
MemoryLimit=512M

# CPU limit
CPUQuota=50%

# File descriptor limit
LimitNOFILE=65535
```

### Logging

```ini
# Log to syslog (default)
StandardOutput=journal
StandardError=journal

# Log to file
StandardOutput=append:/var/log/myapp/stdout.log
StandardError=append:/var/log/myapp/stderr.log
```

## Management Commands

```bash
# Start/Stop/Restart
systemctl start myapp
systemctl stop myapp
systemctl restart myapp

# Status and logs
systemctl status myapp
journalctl -u myapp -f          # Follow logs
journalctl -u myapp --since today

# Enable/Disable auto-start
systemctl enable myapp
systemctl disable myapp

# Reload after editing service file
systemctl daemon-reload
```

## Template for Multiple Instances

Create `/etc/systemd/system/myapp@.service`:

```ini
[Unit]
Description=My App Instance %i
After=network.target

[Service]
Type=simple
WorkingDirectory=/var/www/myapp
ExecStart=/usr/bin/node server.js
Environment=PORT=%i

[Install]
WantedBy=multi-user.target
```

Usage:

```bash
systemctl start myapp@3000
systemctl start myapp@3001
systemctl enable myapp@3000 myapp@3001
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Service won't start | Check `journalctl -u myapp -e` for errors |
| Node not found | Use absolute path: `which node` |
| Permission denied | Check User/Group and file permissions |
| Port in use | Check: `lsof -i :PORT` |
| Restart loop | Check StartLimitBurst, increase RestartSec |

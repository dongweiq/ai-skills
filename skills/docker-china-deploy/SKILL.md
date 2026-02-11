---
name: docker-china-deploy
description: Deploy Docker containers in China with mirror acceleration. Use when installing Docker in China, configuring registry mirrors, or deploying containers on Chinese servers.
---

# Docker China Deploy

Install and configure Docker with Chinese mirror acceleration.

## Install Docker

### RHEL/CentOS/OpenCloudOS

```bash
# Remove old versions
dnf remove -y docker docker-client docker-common docker-engine

# Install from official repo
dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
dnf install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Or use Aliyun mirror (faster in China)
dnf config-manager --add-repo https://mirrors.aliyun.com/docker-ce/linux/centos/docker-ce.repo
dnf install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
```

### Ubuntu/Debian

```bash
apt update
apt install -y ca-certificates curl gnupg

# Add Docker GPG key
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Add repo
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" > /etc/apt/sources.list.d/docker.list

apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
```

## Configure Mirror Acceleration

Create `/etc/docker/daemon.json`:

```json
{
    "registry-mirrors": [
        "https://docker.1ms.run",
        "https://docker.xuanyuan.me",
        "https://hub.rat.dev",
        "https://docker.m.daocloud.io"
    ],
    "log-driver": "json-file",
    "log-opts": {
        "max-size": "100m",
        "max-file": "3"
    }
}
```

Apply changes:

```bash
systemctl daemon-reload
systemctl restart docker
systemctl enable docker
```

## Verify Installation

```bash
# Check version
docker --version
docker compose version

# Test pull (should be fast with mirrors)
docker pull hello-world
docker run hello-world

# Check mirror is working
docker info | grep -A 5 "Registry Mirrors"
```

## Common Mirror List (2024)

| Mirror | URL | Notes |
|--------|-----|-------|
| 1ms | https://docker.1ms.run | Fast, stable |
| 玄元 | https://docker.xuanyuan.me | Fast |
| rat.dev | https://hub.rat.dev | Backup |
| DaoCloud | https://docker.m.daocloud.io | Official |

> ⚠️ Mirrors may change availability. Test before production use.

## Docker Compose Example

```yaml
# docker-compose.yml
version: '3.8'
services:
  web:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./html:/usr/share/nginx/html
    restart: unless-stopped
```

```bash
# Start
docker compose up -d

# View logs
docker compose logs -f

# Stop
docker compose down
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Pull timeout | Add more mirrors, check network |
| Permission denied | Add user to docker group: `usermod -aG docker $USER` |
| Disk full | Clean: `docker system prune -a` |
| Port conflict | Check: `netstat -tlnp | grep <port>` |

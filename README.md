# AI Skills Collection

[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

🛠️ 跨平台 AI 技能集合 - 可在多种 AI 编程工具中使用

A cross-platform collection of AI skills that work with multiple AI coding assistants.

## 🎯 支持的 AI 工具

| 工具 | 配置方式 | 状态 |
|------|----------|------|
| [Claude Code](https://claude.ai) | `CLAUDE.md` | ✅ |
| [Cursor](https://cursor.com) | `.cursorrules` | ✅ |
| [OpenClaw](https://openclaw.ai) | `SKILL.md` | ✅ |
| [Aider](https://aider.chat) | `.aider.conf.yml` | ✅ |
| [Continue](https://continue.dev) | `.continuerc.json` | ✅ |
| [Cline](https://github.com/cline/cline) | `.clinerules` | ✅ |
| [Windsurf](https://codeium.com/windsurf) | `.windsurfrules` | ✅ |

## 📦 技能列表

### 🔧 服务器运维

| 技能 | 描述 | 语言 |
|------|------|------|
| [nginx-site-deploy](skills/nginx-site-deploy) | Nginx 网站部署 + SSL 证书配置 | Bash |
| [docker-china-deploy](skills/docker-china-deploy) | Docker 国内镜像加速部署 | Bash |
| [systemd-node-service](skills/systemd-node-service) | Node.js 应用 systemd 服务化 | Bash |

### 🌐 网站开发

| 技能 | 描述 | 语言 |
|------|------|------|
| [visitor-counter](skills/visitor-counter) | 网站访客统计 + IP 地理位置显示 | Node.js |
| [ai-news-generator](skills/ai-news-generator) | AI 驱动的每日新闻评论网站 | Node.js |

### 🕷️ 数据采集

| 技能 | 描述 | 语言 |
|------|------|------|
| [playwright-scraper](skills/playwright-scraper) | 无头浏览器动态页面抓取 | Node.js |
| [education-pdf-scraper](skills/education-pdf-scraper) | 国家智慧教育平台教材下载 | Node.js |

### 🤖 AI 工具

| 技能 | 描述 | 语言 |
|------|------|------|
| [openclaw-cron-setup](skills/openclaw-cron-setup) | OpenClaw 定时任务配置指南 | - |

### 📊 办公效率

| 技能 | 描述 | 语言 |
|------|------|------|
| [invoice-summary](skills/invoice-summary) | 发票汇总工具 - 批量提取发票信息生成Excel | Python |

## 🚀 快速使用

### 方式一：复制单个技能

直接复制 `skills/<skill-name>` 目录到你的项目中。

### 方式二：添加为 Git Submodule

```bash
git submodule add https://gitee.com/dongweiq/ai-skills.git .ai-skills
```

### 方式三：使用安装脚本

```bash
# 安装单个技能到当前项目
curl -sL https://gitee.com/dongweiq/ai-skills/raw/main/install.sh | bash -s nginx-site-deploy
```

### 方式四：OpenClaw 直接使用

将技能目录复制到 OpenClaw workspace 的 `skills/` 目录下：

```bash
cp -r skills/nginx-site-deploy ~/.openclaw/workspace/skills/
```

重启 OpenClaw 后即可自动识别使用。

## 📁 技能结构

每个技能遵循统一的目录结构：

```
skills/<skill-name>/
├── SKILL.md          # 技能说明（AI读取）
├── scripts/          # 可执行脚本（如需要）
│   └── main.js
└── references/       # 参考文档（可选）
```

### SKILL.md 格式规范

```markdown
---
name: skill-name
description: 简短描述，说明技能用途和触发条件
---

# 技能名称

## 功能描述
详细说明这个技能做什么...

## 使用方法
具体命令和步骤...
```

## 🔧 配置不同 AI 工具

### Claude Code / Claude Desktop

创建 `CLAUDE.md`：

```markdown
## Available Skills

### nginx-site-deploy
快速部署静态网站到 Nginx，包含 SSL 证书配置。
参考: .ai-skills/skills/nginx-site-deploy/SKILL.md

### visitor-counter
为网站添加访客统计功能，显示访客序号、来源国家、IP。
参考: .ai-skills/skills/visitor-counter/SKILL.md
```

### Cursor

创建 `.cursorrules`：

```
You have access to the following skills in .ai-skills/skills/:

- nginx-site-deploy: Nginx 网站部署 + SSL 证书
- visitor-counter: 网站访客统计
- playwright-scraper: 动态页面抓取
- docker-china-deploy: Docker 国内镜像配置

Read the SKILL.md file in each skill directory for detailed instructions.
```

### Aider

在 `.aider.conf.yml` 中添加：

```yaml
read:
  - .ai-skills/skills/*/SKILL.md
```

### Continue

在 `.continuerc.json` 中添加：

```json
{
  "docs": [
    {
      "name": "AI Skills",
      "startUrl": ".ai-skills/skills/"
    }
  ]
}
```

### Cline

创建 `.clinerules`：

```
# Skills
Read .ai-skills/skills/*/SKILL.md for available tools.
```

### Windsurf

创建 `.windsurfrules`：

```
Available skills are documented in .ai-skills/skills/*/SKILL.md
```

## 🤝 贡献新技能

1. Fork 本仓库
2. 在 `skills/` 下创建新目录
3. 按照上述结构添加文件
4. 提交 Pull Request

### 技能要求

- ✅ 包含清晰的 `SKILL.md`，带有 frontmatter（name + description）
- ✅ description 要说明技能用途和触发条件
- ✅ 脚本可独立运行（不依赖特定 AI 工具）
- ✅ 简洁优先，避免冗余文档

## 📄 License

[MIT License](LICENSE)

---

Made with 🌾 by [dongweiq](https://gitee.com/dongweiq)

**最后更新**: 2026-02-11

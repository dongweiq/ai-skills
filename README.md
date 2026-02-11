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

| 技能 | 描述 | 语言 |
|------|------|------|
| [invoice-summary](skills/invoice-summary) | 发票汇总工具 - 批量提取发票信息生成Excel | Python |

## 🚀 快速使用

### 方式一：复制单个技能

直接复制 `skills/<skill-name>` 目录到你的项目中。

### 方式二：添加为 Git Submodule

```bash
git submodule add https://github.com/dongweiq/ai-skills.git .ai-skills
```

### 方式三：使用安装脚本

```bash
# 安装单个技能到当前项目
curl -sL https://raw.githubusercontent.com/dongweiq/ai-skills/main/install.sh | bash -s invoice-summary
```

## 📁 技能结构

每个技能遵循统一的目录结构：

```
skills/<skill-name>/
├── SKILL.md          # 技能说明（AI读取）
├── README.md         # 人类可读文档
├── scripts/          # 可执行脚本
│   └── main.py
├── requirements.txt  # Python依赖（如需要）
└── examples/         # 使用示例（可选）
```

### SKILL.md 格式规范

```markdown
---
name: skill-name
description: 简短描述
version: 1.0.0
author: your-name
language: python|bash|node
requirements:
  - python>=3.7
  - pdfplumber
---

# 技能名称

## 功能描述
详细说明这个技能做什么...

## 使用方法
\`\`\`bash
python scripts/main.py <args>
\`\`\`

## 参数说明
- `--input`: 输入路径
- `--output`: 输出路径
```

## 🔧 配置不同 AI 工具

### Claude Code / Claude Desktop

创建 `CLAUDE.md`：

```markdown
## Available Skills

### invoice-summary
从发票压缩包批量提取信息生成Excel汇总表。
使用: `python .ai-skills/skills/invoice-summary/scripts/extract_invoices.py <目录>`
```

### Cursor

创建 `.cursorrules`：

```
You have access to the following skills in .ai-skills/skills/:

- invoice-summary: 发票汇总工具
  Usage: python .ai-skills/skills/invoice-summary/scripts/extract_invoices.py <dir>
  
When user asks about invoices or reimbursement, use this skill.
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

- ✅ 包含清晰的 `SKILL.md`
- ✅ 脚本可独立运行（不依赖特定AI工具）
- ✅ 包含使用示例
- ✅ 列出所有依赖

## 📄 License

[MIT License](LICENSE)

---

Made with 🌾 by [dongweiq](https://github.com/dongweiq)

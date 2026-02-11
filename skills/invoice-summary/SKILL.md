---
name: invoice-summary
description: 发票汇总工具 - 从压缩包批量提取发票信息生成Excel汇总表
version: 1.0.0
author: dongweiq
language: python
requirements:
  - python>=3.7
  - pdfplumber>=0.10.0
  - openpyxl>=3.1.0
tags:
  - invoice
  - excel
  - pdf
  - reimbursement
  - finance
---

# 发票汇总工具 (Invoice Summary)

从发票压缩包中批量提取信息，生成 Excel 汇总表，方便报销。

## 支持的发票类型

- **火车票** (12306电子客票) - 自动提取出行日期和路线
- **地铁/公交** (亿通行、一卡通等)
- **其他电子发票** (增值税普通发票)

## 使用方法

```bash
# 安装依赖
pip install -r requirements.txt

# 基本用法
python scripts/extract_invoices.py /path/to/发票目录

# 指定输出目录
python scripts/extract_invoices.py /path/to/发票目录 -o /path/to/输出目录

# 只保留指定年份
python scripts/extract_invoices.py /path/to/发票目录 -y 2026

# 指定日期范围
python scripts/extract_invoices.py /path/to/发票目录 --min-date 2026-01-01 --max-date 2026-06-30
```

## 参数说明

| 参数 | 说明 |
|------|------|
| `source_dir` | 发票所在目录（必填） |
| `-o, --output` | 输出目录（默认：源目录/报销材料） |
| `-y, --year` | 只保留指定年份的发票 |
| `--min-date` | 最小日期 (YYYY-MM-DD) |
| `--max-date` | 最大日期 (YYYY-MM-DD) |
| `--no-train-date` | 火车票使用开票日期而非出行日期 |

## 输出结果

```
报销材料/
├── 26117000000143394129.pdf
├── 26117000000143394138.pdf
├── ...
└── 发票汇总.xlsx
```

Excel 汇总表包含：序号、发票号码、类型、日期、金额、路线/销方、项目

## 关键提取逻辑

### 火车票日期
- 默认提取**出行日期**（实际乘车时间），而非开票日期
- 匹配格式：`2026年01月12日 19:36开`

### 去重规则
- 按发票号码去重
- XML 信息优先（更准确）
- 金额取较大值

## 常见问题

**Q: 金额提取错误？**
A: 优先使用XML数据，PDF提取可能受身份证号等大数字干扰

**Q: 压缩包解压乱码？**
A: 自动尝试 cp437→gbk 编码转换

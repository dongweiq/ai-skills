# Invoice Summary (发票汇总工具)

从发票压缩包中批量提取信息，生成 Excel 汇总表。

## Quick Start

```bash
pip install -r requirements.txt
python scripts/extract_invoices.py /path/to/invoices
```

## Features

- 🚄 火车票 - 自动提取出行日期和路线
- 🚇 地铁/公交 - 亿通行、一卡通等
- 📄 电子发票 - 增值税普通发票
- 🔄 自动去重 - 按发票号码
- 📅 日期过滤 - 按年份或日期范围

See [SKILL.md](SKILL.md) for detailed documentation.

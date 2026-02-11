---
name: education-pdf-scraper
description: Scrape textbooks from China's National Smart Education Platform (smartedu.cn). Use when downloading textbooks, educational materials, or creating PDFs from the national education platform.
---

# Education PDF Scraper

Download textbooks from 国家中小学智慧教育平台 (smartedu.cn) and convert to PDF.

## Overview

The platform serves textbook pages as individual images. This skill:
1. Extracts all page image URLs from a textbook
2. Downloads images in parallel
3. Merges images into a single PDF

## Usage

### 1. Get Textbook URL

Browse https://basic.smartedu.cn/tchMaterial and find your textbook.
Copy the URL, e.g.: `https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=xxx`

### 2. Run Scraper Script

```bash
node scripts/scrape-textbook.js "<textbook-url>" "<output-name>"
```

Example:
```bash
node scripts/scrape-textbook.js "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=b8e9a3f7-xxx" "高中信息技术必修1"
```

## Script Details

See `scripts/scrape-textbook.js` for the full implementation.

Key steps:
1. **Extract contentId** from URL
2. **Fetch metadata** from API: `https://s-file-1.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{contentId}.json`
3. **Get page URLs** from `relations.national_course_resource.items[].source`
4. **Download images** with concurrency control
5. **Convert to PDF** using sharp + pdfkit

## Dependencies

```bash
npm install axios sharp pdfkit p-limit
```

## Output Structure

```
output/
├── 高中信息技术必修1/
│   ├── pages/           # Downloaded images
│   │   ├── 001.jpg
│   │   ├── 002.jpg
│   │   └── ...
│   └── 高中信息技术必修1.pdf
```

## Notes

- **Rate limiting**: Use 3-5 concurrent downloads to avoid blocking
- **Image quality**: Platform serves ~1200px width images
- **File size**: ~50MB per 100-page textbook
- **Timeout**: Large textbooks may take 5-10 minutes

## API Reference

```
# Textbook metadata
GET https://s-file-1.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{contentId}.json

# Page image
GET https://r{1-3}-ndr.ykt.cbern.com.cn/edu_product/esp/assets_document/{pageId}.pkg/pdf.js/page_{n}.jpg
```

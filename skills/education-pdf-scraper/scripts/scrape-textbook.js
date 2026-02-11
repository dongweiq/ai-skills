const axios = require('axios');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const PDFDocument = require('pdfkit');
const pLimit = require('p-limit').default;

const CONCURRENCY = 5;

async function scrapeTextbook(url, outputName) {
    // Extract contentId from URL
    const contentId = new URL(url).searchParams.get('contentId');
    if (!contentId) throw new Error('Invalid URL: missing contentId');
    
    console.log(`📚 Fetching textbook metadata: ${contentId}`);
    
    // Fetch metadata
    const metaUrl = `https://s-file-1.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/${contentId}.json`;
    const { data: meta } = await axios.get(metaUrl);
    
    // Extract page URLs
    const pages = meta.relations?.national_course_resource?.items || [];
    if (pages.length === 0) throw new Error('No pages found');
    
    console.log(`📄 Found ${pages.length} pages`);
    
    // Create output directories
    const outputDir = path.join('output', outputName);
    const pagesDir = path.join(outputDir, 'pages');
    fs.mkdirSync(pagesDir, { recursive: true });
    
    // Download pages with concurrency limit
    const limit = pLimit(CONCURRENCY);
    const downloadTasks = pages.map((page, index) => 
        limit(async () => {
            const pageNum = String(index + 1).padStart(3, '0');
            const outputPath = path.join(pagesDir, `${pageNum}.jpg`);
            
            if (fs.existsSync(outputPath)) {
                console.log(`⏭️  Page ${pageNum} exists, skipping`);
                return outputPath;
            }
            
            // Construct image URL from page source
            const imageUrl = page.source || page.ti_storages?.[0]?.source;
            if (!imageUrl) {
                console.log(`⚠️  Page ${pageNum} has no source URL`);
                return null;
            }
            
            try {
                const response = await axios.get(imageUrl, { 
                    responseType: 'arraybuffer',
                    timeout: 30000
                });
                fs.writeFileSync(outputPath, response.data);
                console.log(`✅ Downloaded page ${pageNum}`);
                return outputPath;
            } catch (err) {
                console.log(`❌ Failed page ${pageNum}: ${err.message}`);
                return null;
            }
        })
    );
    
    const downloadedPages = (await Promise.all(downloadTasks)).filter(Boolean);
    console.log(`\n📥 Downloaded ${downloadedPages.length}/${pages.length} pages`);
    
    // Create PDF
    console.log('\n📑 Creating PDF...');
    const pdfPath = path.join(outputDir, `${outputName}.pdf`);
    const doc = new PDFDocument({ autoFirstPage: false });
    const writeStream = fs.createWriteStream(pdfPath);
    doc.pipe(writeStream);
    
    for (const pagePath of downloadedPages.sort()) {
        try {
            const metadata = await sharp(pagePath).metadata();
            doc.addPage({ size: [metadata.width, metadata.height] });
            doc.image(pagePath, 0, 0, { width: metadata.width, height: metadata.height });
        } catch (err) {
            console.log(`⚠️  Skipping ${pagePath}: ${err.message}`);
        }
    }
    
    doc.end();
    await new Promise(resolve => writeStream.on('finish', resolve));
    
    const stats = fs.statSync(pdfPath);
    console.log(`\n✨ PDF created: ${pdfPath} (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
}

// CLI
const [,, url, name] = process.argv;
if (!url || !name) {
    console.log('Usage: node scrape-textbook.js <url> <output-name>');
    process.exit(1);
}

scrapeTextbook(url, name).catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
});

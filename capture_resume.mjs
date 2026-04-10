import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  
  // Set viewport to A4 size for PDF
  await page.setViewport({ width: 1200, height: 1600 });
  
  // Generate PDF
  await page.pdf({
    path: '/home/ubuntu/Guilherme_Laia_Curriculo.pdf',
    format: 'A4',
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    printBackground: true
  });
  
  console.log('PDF generated: /home/ubuntu/Guilherme_Laia_Curriculo.pdf');
  
  await browser.close();
})();

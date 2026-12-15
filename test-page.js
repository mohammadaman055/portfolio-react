import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  page.on('pageerror', error => {
    errors.push(error.message);
  });
  
  try {
    await page.goto('http://localhost:5174', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);
    
    // Check if main sections are rendered
    const sections = await page.$$eval('section', els => els.map(el => el.id));
    console.log('Sections found:', sections);
    
    // Check for theme toggle
    const themeToggle = await page.$('button[aria-label*="theme" i]');
    console.log('Theme toggle found:', !!themeToggle);
    
    // Check for navigation
    const nav = await page.$('nav');
    console.log('Navigation found:', !!nav);
    
    if (errors.length > 0) {
      console.log('Console errors:', errors);
    } else {
      console.log('No console errors!');
    }
    
    // Take screenshot
    await page.screenshot({ path: 'portfolio-screenshot.png', fullPage: true });
    console.log('Screenshot saved to portfolio-screenshot.png');
    
  } catch (e) {
    console.error('Error:', e.message);
  }
  
  await browser.close();
})();
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => {
    console.log(`BROWSER CONSOLE [${msg.type()}]:`, msg.text());
  });
  
  page.on('pageerror', err => {
    console.log(`BROWSER ERROR:`, err.message);
  });
  
  page.on('requestfailed', request => {
    console.log(`BROWSER REQUEST FAILED: ${request.url()} - ${request.failure()?.errorText}`);
  });

  try {
    // First go to login
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle0' });
    
    // Use the dev auto login button
    console.log('Clicking Dev Auto Login...');
    await page.click('button[type="submit"]'); // The last submit button is the dev auto login?
    // Let's be more specific
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const devBtn = btns.find(b => b.textContent.includes('Quick Login'));
      if (devBtn) devBtn.click();
    });

    await page.waitForNavigation({ waitUntil: 'networkidle0' });
    console.log('Logged in! URL is now:', page.url());

    // Now go to courses
    await page.goto('http://localhost:3000/courses', { waitUntil: 'networkidle0', timeout: 15000 });
    const content = await page.content();
    console.log('HTML Length:', content.length);
    const hasTitle = content.includes('Master the Universe');
    console.log('Has Title:', hasTitle);
    
    // What else is on the page? Let's get the text of the main element
    const mainText = await page.evaluate(() => {
      const main = document.querySelector('main');
      return main ? main.innerText : 'NO MAIN FOUND';
    });
    console.log('Main text length:', mainText.length);
    if (mainText.length < 100) console.log('Main text:', mainText);

  } catch (e) {
    console.log('NAVIGATION ERROR:', e.message);
  }
  
  await browser.close();
})();

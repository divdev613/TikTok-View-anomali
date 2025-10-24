const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium-browser',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.goto('https://vt.tiktok.com/ZSUvx8Jo4/'); // Ganti dengan URL video TikTok yang Anda inginkan
  console.log('Menonton video...');
  await new Promise(resolve => setTimeout(resolve, 30000)); // Tonton selama 30 detik
  console.log('Selesai menonton.');
  await browser.close();
})();

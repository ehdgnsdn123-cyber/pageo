import { chromium } from 'playwright';

const url = process.argv[2] || 'http://localhost:3000';
const output = process.argv[3] || 'screenshot.png';

const browser = await chromium.launch();

// 데스크탑
const desktop = await browser.newPage();
await desktop.setViewportSize({ width: 1440, height: 900 });
await desktop.goto(url, { waitUntil: 'networkidle' });
await desktop.screenshot({ path: `desktop_${output}`, fullPage: true });
console.log(`✅ 데스크탑 스크린샷: desktop_${output}`);

// 모바일
const mobile = await browser.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.goto(url, { waitUntil: 'networkidle' });
await mobile.screenshot({ path: `mobile_${output}`, fullPage: true });
console.log(`✅ 모바일 스크린샷: mobile_${output}`);

await browser.close();

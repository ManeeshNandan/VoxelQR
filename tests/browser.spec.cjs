const { test, expect } = require('@playwright/test');
test.use({ acceptDownloads:true, reducedMotion:'reduce' });
test('generate, transform, decode and download QR',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 await page.locator('#url').fill('https://example.org/voxel');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await page.locator('#morph').click();
 await page.locator('#validate-qr').click();
 await expect(page.locator('#status')).toContainText('validation passed');
 for(const format of ['png','jpg','svg']){
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-export="'+format+'"]').click()]);
  expect(download.suggestedFilename()).toMatch(new RegExp('\\.'+format+'$'));
  expect(await download.failure()).toBeNull();
 }
});
test('Unicode text and invalid URL',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await page.locator('#content-type').selectOption('text');
 await page.locator('#url').fill('こんにちは മലയാളം');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await page.locator('#validate-qr').click();
 await expect(page.locator('#status')).toContainText('validation passed');
 await page.locator('#content-type').selectOption('url');
 await page.locator('#url').fill('ftp://example.org');
 await page.getByRole('button',{name:'Generate QR'}).click();
 await expect(page.locator('#status')).toContainText('Unable to generate');
});
test('mobile layout and preview',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:8000/');
 await page.locator('#fullscreen').click();
 await expect(page.locator('#preview-panel')).toHaveClass(/expanded/);
 await page.keyboard.press('Escape');
 await expect(page.locator('#preview-panel')).not.toHaveClass(/expanded/);
 await page.locator('#dark-toggle').click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

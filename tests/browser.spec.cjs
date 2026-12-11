const { test, expect } = require('@playwright/test');
const fs=require('node:fs/promises');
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
  const data=await fs.readFile(await download.path());
  if(format==='png')expect(data.subarray(0,8).toString('hex')).toBe('89504e470d0a1a0a');
  if(format==='jpg')expect(data.subarray(0,2).toString('hex')).toBe('ffd8');
  if(format==='svg')expect(data.toString()).toContain('<svg');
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
test('GIF file signature and trailer',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('#status')).toContainText('QR generated');
 const [download]=await Promise.all([page.waitForEvent('download',{timeout:60000}),page.locator('#gif-export').click()]);
 const data=await fs.readFile(await download.path());
 expect(data.subarray(0,6).toString()).toBe('GIF89a');
 expect(data.readUInt16LE(6)).toBe(320);
 expect(data.readUInt16LE(8)).toBe(320);
 expect(data.at(-1)).toBe(59);
});

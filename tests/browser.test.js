import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'http://localhost:5173';
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

async function runTests() {
  console.log('\n🚀 Starting Teganya Expense Tracker Browser Test Suite...\n');
  console.log(`Connecting to Chrome at: ${CHROME_PATH}`);
  console.log(`Target URL: ${BASE_URL}\n`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    // ----------------------------------------------------
    // TEST 1: Initial Page Load & Identity
    // ----------------------------------------------------
    console.log('--- Test 1: Page Load & Visual Branding ---');
    await page.goto(BASE_URL, { waitUntil: 'networkidle0', timeout: 15000 });

    const title = await page.title();
    assert(title.includes('Teganya'), `Page title contains 'Teganya' (got: "${title}")`);

    const brandText = await page.$eval('header', (el) => el.innerText);
    assert(brandText.includes('Teganya'), 'Header contains Teganya brand logo and name');
    assert(brandText.includes('Quick Log Cash'), 'Header contains Quick Log Cash action button');
    assert(brandText.includes('*182#'), 'Header contains *182# Dial USSD trigger');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_desktop_overview.png') });
    console.log(`  📸 Screenshot saved: 01_desktop_overview.png`);

    // ----------------------------------------------------
    // TEST 2: Balance Cards & Currency Figures
    // ----------------------------------------------------
    console.log('\n--- Test 2: Balance Cards & Net Currency Reconciler ---');
    const balanceCardsText = (await page.$eval('main', (el) => el.innerText)).toLowerCase();
    assert(balanceCardsText.includes('total net balance'), 'Total Net Balance card is rendered');
    assert(balanceCardsText.includes('momo wallet'), 'Mobile Money (MoMo) card is rendered');
    assert(balanceCardsText.includes('physical cash'), 'Physical Cash card is rendered');
    assert(balanceCardsText.includes('bank accounts'), 'Bank Accounts card is rendered');
    assert(balanceCardsText.includes('rwf'), 'All currency amounts are explicitly denominated in RWF');

    // ----------------------------------------------------
    // TEST 3: Navigation Tab Switching
    // ----------------------------------------------------
    console.log('\n--- Test 3: Tab Routing & View Switching ---');

    // USSD Tab
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('aside button, nav button'));
      const ussdBtn = buttons.find((b) => b.textContent.includes('USSD Quick Actions'));
      if (ussdBtn) ussdBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const ussdViewText = await page.$eval('main', (el) => el.innerText);
    assert(
      ussdViewText.includes('USSD Direct Action Triggers') || ussdViewText.includes('Syntax Architect'),
      'Navigated to USSD Quick Actions & Syntax Architect'
    );
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_ussd_actions.png') });
    console.log(`  📸 Screenshot saved: 02_ussd_actions.png`);

    // Expenses Tab
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('aside button, nav button'));
      const expBtn = buttons.find((b) => b.textContent.includes('Expenses & Tags'));
      if (expBtn) expBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const expViewText = await page.$eval('main', (el) => el.innerText);
    assert(expViewText.includes('Transactions & Tag Registry'), 'Navigated to Transactions & Tag Registry');
    assert(expViewText.includes('Export CSV'), 'Export CSV button is present');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_expenses_list.png') });
    console.log(`  📸 Screenshot saved: 03_expenses_list.png`);

    // Analytics Tab
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('aside button, nav button'));
      const anBtn = buttons.find((b) => b.textContent.includes('Financial Analytics'));
      if (anBtn) anBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const anViewText = await page.$eval('main', (el) => el.innerText);
    assert(
      anViewText.includes('Financial Analytics & Velocity'),
      'Navigated to Financial Analytics view'
    );
    assert(anViewText.includes('Budget Category Allocations'), 'Category budget tracking is present');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_analytics_view.png') });
    console.log(`  📸 Screenshot saved: 04_analytics_view.png`);

    // Return to Overview
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('aside button, nav button'));
      const overBtn = buttons.find((b) => b.textContent.includes('Overview Dashboard'));
      if (overBtn) overBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // ----------------------------------------------------
    // TEST 4: Quick Cash Expense Logging Modal
    // ----------------------------------------------------
    console.log('\n--- Test 4: Quick Cash Logging Flow ---');

    // Click "Quick Log Cash" in header
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('header button'));
      const cashBtn = buttons.find((b) => b.textContent.includes('Quick Log Cash'));
      if (cashBtn) cashBtn.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    // Verify modal is open
    const modalVisible = await page.$eval('form', (el) => !!el);
    assert(modalVisible, 'Quick Log Cash modal opened');

    // Fill amount and payee
    await page.type('input[type="number"]', '3800');
    const textInputs = await page.$$('form input[type="text"]');
    if (textInputs.length > 0) {
      await textInputs[0].type('Test Market Fresh Bread & Milk');
    }

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_quick_cash_modal.png') });
    console.log(`  📸 Screenshot saved: 05_quick_cash_modal.png`);

    // Submit form
    await page.evaluate(() => {
      const submitBtn = document.querySelector('form button[type="submit"]');
      if (submitBtn) submitBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // Verify transaction appears in recent list
    const updatedList = await page.$eval('main', (el) => el.innerText);
    assert(
      updatedList.includes('Test Market Fresh Bread & Milk'),
      'Newly logged cash transaction recorded in ledger'
    );
    assert(
      updatedList.includes('3,800 RWF') || updatedList.includes('3800'),
      'Transaction amount displayed accurately in RWF'
    );

    // ----------------------------------------------------
    // TEST 5: Interactive USSD Simulator Flow
    // ----------------------------------------------------
    console.log('\n--- Test 5: USSD Direct Dial Simulator & Auto-Log ---');

    // Click "Dial USSD *182#"
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('header button'));
      const dialBtn = buttons.find((b) => b.textContent.includes('Dial USSD') || b.textContent.includes('*182#'));
      if (dialBtn) dialBtn.click();
    });

    // Wait for carrier session prompt
    await new Promise((r) => setTimeout(r, 1200));

    const ussdModalText = await page.evaluate(() => {
      const modal = document.querySelector('div.fixed.z-50');
      return modal ? modal.innerText : '';
    });
    assert(
      ussdModalText.includes('Prompt') || ussdModalText.includes('MTN') || ussdModalText.includes('MoMo'),
      'Interactive carrier USSD prompt loaded'
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_ussd_simulator_prompt.png') });
    console.log(`  📸 Screenshot saved: 06_ussd_simulator_prompt.png`);

    // Enter PIN
    const pinInput = await page.$('input[type="password"]');
    if (pinInput) {
      await pinInput.type('1234');
      await page.evaluate(() => {
        const submitBtn = document.querySelector('form button[type="submit"]');
        if (submitBtn) submitBtn.click();
      });
      await new Promise((r) => setTimeout(r, 600));

      const successModalText = await page.evaluate(() => {
        const modal = document.querySelector('div.fixed.z-50');
        return modal ? modal.innerText : '';
      });
      assert(
        successModalText.includes('Approved') || successModalText.includes('Done'),
        'USSD session simulation confirmed and approved'
      );

      // Close modal
      await page.evaluate(() => {
        const doneBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Done'));
        if (doneBtn) doneBtn.click();
      });
      await new Promise((r) => setTimeout(r, 500));
    }

    // ----------------------------------------------------
    // TEST 6: Responsive Mobile Viewport
    // ----------------------------------------------------
    console.log('\n--- Test 6: Mobile Viewport & Bottom Navigation Bar ---');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await new Promise((r) => setTimeout(r, 500));

    const bottomNavExists = await page.evaluate(() => {
      const nav = document.querySelector('nav.fixed.bottom-0');
      return !!nav && window.getComputedStyle(nav).display !== 'none';
    });
    assert(bottomNavExists, 'Bottom navigation bar rendered for mobile screens (390px)');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_mobile_view.png') });
    console.log(`  📸 Screenshot saved: 07_mobile_view.png`);

  } catch (err) {
    console.error('Test Execution Error:', err);
    failed++;
  } finally {
    await browser.close();
  }

  console.log('\n========================================');
  console.log(`🏁 Test Summary: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();

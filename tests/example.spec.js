const { test, expect } = require('@playwright/test');

// Test Data
const testCases = [
  { id: 'Pos_Fun_01', input: 'api rata yanavaa', expected: 'අපි රට යනවා' },
  { id: 'Pos_Fun_02', input: 'ikmanata enna naethnam bas eka mis veyi.', expected: 'ඉක්මනට එන්න නැත්නම් බස් එක මිස් වෙයි.' },
  { id: 'Pos_Fun_03', input: 'eyaa akamaethi nam mama eeka nokara innam.', expected: 'එයා අකමැති නම් මම ඒක නොකර ඉන්නම්.' },
  { id: 'Pos_Fun_04', input: 'eyaata dhaen uNa saniipadha?', expected: 'එයාට දැන් උණ සනීපද?' },
  { id: 'Pos_Fun_05', input: 'karuNaakaralaa eeka thibba thaena thiyanna.', expected: 'කරුණාකරලා ඒක තිබ්බ තැන තියන්න.' },
  { id: 'Pos_Fun_06', input: 'suBha aluth avurudhdhak veevaa! ', expected: 'සුභ අලුත් අවුරුද්දක් වේවා!' },
  { id: 'Pos_Fun_07', input: 'mata RS.1000k Nayata dhenna puLuvandha? ', expected: 'මට RS.1000ක් ණයට දෙන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_08', input: 'hari, mama eeka velaavata sabmit karannam. ', expected: 'මට RS.1000ක් ණයට දෙන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_09', input: 'karuNaakaralaa oyaata ehema karannee naethuva inna puLuvandha?', expected: 'කරුණාකරලා ඔයාට එහෙම කරන්නේ නැතුව ඉන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_10', input: 'anidhdhata anivaaren varen. ', expected: 'අනිද්දට අනිවාරෙන් වරෙන්.' },
  { id: 'Pos_Fun_11', input: 'mama lekchar ekaka innee. ', expected: 'මම ලෙක්චර් එකක ඉන්නේ.' },
  { id: 'Pos_Fun_12', input: 'vathura bonna. ', expected: 'වතුර බොන්න.' },
  { id: 'Pos_Fun_13', input: 'mata balu paetiyek oonee. ', expected: 'මට බලු පැටියෙක් ඕනේ.' },
  { id: 'Pos_Fun_14', input: 'matabalupaetiyekoonee. ', expected: 'මටබලුපැටියෙකෝනේ.' },
  { id: 'Pos_Fun_15', input: 'api dhennaa pereedhaa beech giyaa. ', expected: 'අපි දෙන්නා පෙරේදා beech ගියා.' },
  { id: 'Pos_Fun_16', input: 'mama giya sathiyee eyaata eeka dhunnaa. ', expected: 'මම ගිය සතියේ එයාට ඒක දුන්නා.' },
  { id: 'Pos_Fun_17', input: 'thaaththaa labana maasee rata idhan enavaa. ', expected: 'තාත්තා ලබන මාසේ රට ඉදන් එනවා.' },
  { id: 'Pos_Fun_18', input: 'ehe nam yanna baee. ', expected: 'එහෙ නම් යන්න බෑ.' },
  { id: 'Pos_Fun_19', input: 'api okkoma kattiya miitin ekata yamu. ', expected: 'අපි ඔක්කොම කට්ටිය මීටින් එකට යමු.' },
  { id: 'Pos_Fun_20', input: 'Appstore YouTube Instagram ', expected: 'App store YouTube Instagram' },
  { id: 'Pos_Fun_21', input: 'dhum paanaya saha mathpaenheethuven apee ratee visidhedhahasaka pamaNa janagahanayen vaarshikava maraNayata pathvana bava dhaenagannata thibee.lookaya gath kaLa, ihatha sadhahan heethu dheka nisaa vaarshikava maerena gaNana miliyana dhoLahaki. ', expected: 'දුම් පානය සහ මත්පැන්හේතුවෙන් අපේ රටේ විසිදෙදහසක පමණ ජනගහනයෙන් වාර්ශිකව මරණයට පත්වන බව දැනගන්නට තිබේ.ලෝකය ගත් කළ, ඉහත සදහන් හේතු දෙක නිසා වාර්ශිකව මැරෙන ගණන මිලියන දොළහකි.' },
  { id: 'Pos_Fun_22', input: 'ela ela! supiriyatama vaedee vunaa machan. ', expected: 'එල එල! සුපිරියටම වැඩේ වුනා මචන්.' },
  { id: 'Pos_Fun_23', input: 'mama oyaata udhav karannee naee. ', expected: 'මම ඔයාට උදව් කරන්නේ නෑ.' },
  { id: 'Pos_Fun_24', input: 'karuNaakaralaa anee mata eeka dhenna. ', expected: 'කරුණාකරලා අනේ මට ඒක දෙන්න.' },
  { id: 'Pos_Fun_25', input: 'mama dhaen gedhara neveyi innee. ', expected: 'මම දැන් ගෙදර නෙවෙයි ඉන්නේ.' },
  { id: 'Pos_Fun_26', input: 'kanna epaa.', expected: 'කන්න එපා.' },
  { id: 'Pos_Fun_27', input: 'baee baee.', expected: 'බෑ බෑ.' },
  { id: 'Pos_UI_28', input: '$ # % & ^ ! *', expected: '$ # % & ^ ! *' },
  { id: 'Pos_Fun_29', input: 'mata ehee yanna baee.', expected: 'මට එහේ යන්න බෑ.' },
  { id: 'Pos_Fun_30', input: 'karuNaakaralaa eeka eyaata dhenna epaa.', expected: 'කරුණාකරලා ඒක එයාට දෙන්න එපා.' },
  { id: 'Pos_UI_31', input: 'PVC CDM ATM SMS OTP PIN', expected: 'PVC CDM ATM SMS OTP PIN' },
  { id: 'Pos_Fun_32', input: 'machan eeka maru aa. supiri.', expected: 'මචන් ඒක මරු ආ. සුපිරි.' },
  { id: 'Pos_Fun_33', input: 'oyaa paadam nokaLoth viBhaagaya asamath veyi.', expected: 'ඔයා පාඩම් නොකළොත් විභාගය අසමත් වෙයි.' },
  { id: 'Pos_Fun_34', input: 'ee hindhaa hodhata paadam karalaa viBhaagayata yanna.', expected: 'ඒ හින්දා හොදට පාඩම් කරලා විභාගයට යන්න.' },

];

testCases.forEach(data => {
  test(`Test Case: ${data.id}`, async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    
    // Selectors 
    await page.locator('textarea').nth(0).fill(data.input);
    
    // Wait for conversion
    await page.waitForTimeout(2000);
    
    // Validate
    const output = await page.locator('div').nth(1).textContent();
    console.log(`ID: ${data.id} | Actual: ${output}`);
    
    // Verify
    expect(output).toContain(data.expected);
  });
});

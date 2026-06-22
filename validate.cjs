const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('js/app.js', 'utf8');

// 1. Modal IDs
const modalIds = ['loginModal','registerModal','productModal','checkoutModal'];
console.log('=== MODAL IDs ===');
modalIds.forEach(id => {
  const inHtml = html.includes('id="'+id+'"');
  console.log(id + ': ' + (inHtml ? 'OK HTML' : 'MISSING'));
});

// 2. JS functions referenced in HTML inline handlers
console.log('=== INLINE HANDLER FUNCTIONS ===');
const fnRegex = /on(?:click|input|change|submit)="([a-zA-Z]+)\(/g;
const fns = new Set();
let m;
while ((m = fnRegex.exec(html)) !== null) fns.add(m[1]);
const missing = [];
fns.forEach(fn => {
  // definition patterns: "function name(" or "name = function" or "name(" used as decl
  const re = new RegExp('function\\s+' + fn + '\\b');
  const re2 = new RegExp('\\b' + fn + '\\s*=\\s*(function|\\([^)]*\\)\\s*=>)');
  // also accept "function name(" anywhere, and arrow assignments
  if (!re.test(js) && !re2.test(js)) {
    // last resort: check if name is defined as a function declaration
    const re3 = new RegExp('\\b' + fn + '\\s*\\(');
    if (!re3.test(js)) missing.push(fn);
    else {
      // confirm it's actually defined, not just called - look for declaration
      const declRe = new RegExp('(function\\s+' + fn + '\\s*\\()|(' + fn + '\\s*=)');
      if (!declRe.test(js)) missing.push(fn);
    }
  }
});
if (missing.length === 0) console.log('All ' + fns.size + ' inline handlers appear defined');
else { console.log('POSSIBLY MISSING:'); missing.forEach(f => console.log('  - ' + f)); }

// 3. Nav section IDs
console.log('=== NAV SECTION IDs ===');
['home','categories','listings','deal-of-day','mealshare','business','trending','recent','rewards','qr-section','how-it-works','expansion','contact','testimonials'].forEach(id => {
  console.log('#'+id+': ' + (html.includes('id="'+id+'"') ? 'OK' : 'MISSING'));
});

// 4. Assets
console.log('=== ASSETS ===');
['css/styles.css','js/app.js'].forEach(f => console.log(f+': '+(html.includes(f)?'OK':'MISSING')));

// 5. Element IDs that JS queries via getElementById
console.log('=== JS getElementById targets in HTML ===');
const idRegex = /getElementById\(['"]([^'"]+)['"]\)/g;
let idm;
const idsNeeded = new Set();
while ((idm = idRegex.exec(js)) !== null) idsNeeded.add(idm[1]);
const missingIds = [];
idsNeeded.forEach(id => {
  if (!html.includes('id="'+id+'"') && !js.includes('id="'+id+'"')) missingIds.push(id);
});
if (missingIds.length === 0) console.log('All '+idsNeeded.size+' getElementById targets present');
else { console.log('MISSING IDs:'); missingIds.forEach(i => console.log('  - '+i)); }

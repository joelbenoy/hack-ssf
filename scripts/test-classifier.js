const { classifyText } = require('../server/classifier');

const tests = [
  {
    name: 'Prescription text test',
    text: 'Rx Tablet Paracetamol 650mg once daily after food. Clinic registration 12345. Dr. Rahul Sharma.',
    expectedType: 'Prescription',
    expectedDoc: 'Rahul Sharma'
  },
  {
    name: 'Lab Report text test',
    text: 'Complete blood count CBC laboratory report. Hemoglobin levels 14.2 g/dL (Reference range: 12.0 - 16.0). Aster Labs.',
    expectedType: 'Lab Report',
    expectedDoc: null
  },
  {
    name: 'Pharmacy Bill text test',
    text: 'Apollo Pharmacy tax invoice. Chemist drug store. Total GST medicines paid Rs 840.',
    expectedType: 'Pharmacy Bill',
    expectedDoc: null
  },
  {
    name: 'Discharge Summary test',
    text: 'Discharge summary. Date of Admission: 10-07-2026. Date of Discharge: 15-07-2026. Chief complaints appendicitis. Course in hospital appendectomy.',
    expectedType: 'Discharge Summary',
    expectedDoc: null
  },
  {
    name: 'Non-Medical receipt test',
    text: 'Starbucks coffee bill. Caramel Macchiato total $12.50. Thank you for your visit!',
    expectedType: 'Non-Medical',
    expectedDoc: null
  }
];

console.log('🧪 Starting Medical Document Classifier Tests...');
let passed = 0;

tests.forEach((test, idx) => {
  console.log(`\nTest #${idx + 1}: ${test.name}`);
  const result = classifyText(test.text);
  console.log(`  - Classified as: ${result.documentType} (Confidence: ${result.confidence})`);
  console.log(`  - Extracted doctor: ${result.doctorName}`);
  console.log(`  - Extracted amount: ${result.amount}`);
  console.log(`  - Extracted date: ${result.documentDate}`);

  let testPassed = true;
  if (result.documentType !== test.expectedType) {
    console.error(`  ❌ FAIL: Expected type ${test.expectedType}, got ${result.documentType}`);
    testPassed = false;
  }
  if (test.expectedDoc && result.doctorName !== test.expectedDoc) {
    console.error(`  ❌ FAIL: Expected doctor ${test.expectedDoc}, got ${result.doctorName}`);
    testPassed = false;
  }

  if (testPassed) {
    console.log('  ✅ PASS');
    passed++;
  }
});

console.log(`\n📊 Test Summary: ${passed}/${tests.length} tests passed.`);
process.exit(passed === tests.length ? 0 : 1);

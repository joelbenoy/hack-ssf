const CATEGORIES = {
  PRESCRIPTION: 'Prescription',
  LAB_REPORT: 'Lab Report',
  PHARMACY_BILL: 'Pharmacy Bill',
  HOSPITAL_BILL: 'Hospital Bill',
  MEDICAL_RECEIPT: 'Medical Receipt',
  DISCHARGE_SUMMARY: 'Discharge Summary',
  NON_MEDICAL: 'Non-Medical'
};

const KEYWORDS = {
  [CATEGORIES.PRESCRIPTION]: [
    'rx', 'prescription', 'tablet', 'capsule', 'syrup', 'mg', 'dosage', 'daily', 'twice daily',
    'three times', 'once a day', 'doctor', 'physician', 'clinician', 'advice', 'take 1', 'take 2',
    'caps', 'tabs', 'medication', 'sig', 'dispense', 'treatment'
  ],
  [CATEGORIES.LAB_REPORT]: [
    'lab', 'laboratory', 'report', 'test', 'result', 'reference range', 'reference interval',
    'hemoglobin', 'cholesterol', 'creatinine', 'glucose', 'cbc', 'blood test', 'urine', 'specimen',
    'wbc', 'rbc', 'platelets', 'thyroid', 'bilirubin', 'calcium', 'potassium', 'sodium', 'pathology'
  ],
  [CATEGORIES.PHARMACY_BILL]: [
    'pharmacy', 'chemist', 'drugstore', 'medicine', 'retail invoice', 'tax invoice', 'batch no',
    'expiry', 'exp date', 'mrp', 'discount', 'cgst', 'sgst', 'gst', 'qty', 'rate', 'amount',
    'apollo pharmacy', 'medplus', 'netmeds', 'pharmeasy'
  ],
  [CATEGORIES.HOSPITAL_BILL]: [
    'hospital', 'clinic', 'admission', 'discharge', 'room rent', 'nursing charges', 'icu charges',
    'consultation fee', 'bill details', 'patient id', 'ip number', 'op number', 'registration fee'
  ],
  [CATEGORIES.MEDICAL_RECEIPT]: [
    'receipt', 'paid', 'payment received', 'copay', 'co-payment', 'received with thanks',
    'consultation receipt', 'clinic receipt', 'cash receipt', 'transaction details'
  ],
  [CATEGORIES.DISCHARGE_SUMMARY]: [
    'discharge summary', 'date of admission', 'date of discharge', 'course in hospital',
    'final diagnosis', 'chief complaints', 'history of present illness', 'advice on discharge',
    'condition at discharge', 'investigations'
  ],
  [CATEGORIES.NON_MEDICAL]: [
    'grocery', 'restaurant', 'hotel', 'clothing', 'travel', 'cinema', 'movie', 'school fee',
    'electronics', 'supermarket', 'fuel', 'amazon', 'uber', 'ola', 'flight', 'ticket'
  ]
};

function classifyText(text) {
  if (!text) {
    return {
      isMedical: false,
      documentType: CATEGORIES.NON_MEDICAL,
      confidence: 0,
      reason: 'No text provided.'
    };
  }

  const cleanText = text.toLowerCase();
  
  // Calculate scores
  const scores = {};
  Object.keys(KEYWORDS).forEach(category => {
    scores[category] = 0;
    KEYWORDS[category].forEach(keyword => {
      const regex = new RegExp('\\b' + keyword + '\\b', 'gi');
      const matches = cleanText.match(regex);
      if (matches) {
        scores[category] += matches.length;
      }
    });
  });

  // Normalize scores
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  let bestCategory = CATEGORIES.NON_MEDICAL;
  let maxScore = 0;
  
  Object.keys(scores).forEach(category => {
    if (scores[category] > maxScore) {
      maxScore = scores[category];
      bestCategory = category;
    }
  });

  // If the best category is Non-Medical or maximum score is very low
  if (bestCategory === CATEGORIES.NON_MEDICAL || maxScore === 0) {
    return {
      isMedical: false,
      documentType: CATEGORIES.NON_MEDICAL,
      confidence: totalScore > 0 ? scores[CATEGORIES.NON_MEDICAL] / totalScore : 1.0,
      reason: 'Contains non-medical or general keywords.'
    };
  }

  const confidence = totalScore > 0 ? scores[bestCategory] / totalScore : 0;

  // Extract Metadata
  const metadata = extractMetadata(text);

  return {
    isMedical: true,
    documentType: bestCategory,
    confidence: Math.round(confidence * 100) / 100,
    ...metadata,
    reason: `Highest match score in category ${bestCategory} with ${maxScore} occurrences.`
  };
}

function extractMetadata(text) {
  let documentDate = null;
  let providerName = null;
  let doctorName = null;
  let amount = null;

  // Extract Doctor Name (e.g. Dr. Rahul Sharma)
  const docMatch = text.match(/(?:dr\.|dr)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
  if (docMatch) {
    doctorName = docMatch[1];
  }

  // Extract Date
  // Formats: DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD
  const dateMatch = text.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})\b/) ||
                    text.match(/\b(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})\b/);
  if (dateMatch) {
    if (dateMatch[3].length === 4) {
      // YYYY-MM-DD
      documentDate = new Date(`${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}`);
    } else {
      // DD-MM-YYYY -> MM/DD/YYYY
      documentDate = new Date(`${dateMatch[2]}/${dateMatch[1]}/${dateMatch[3]}`);
    }
    if (isNaN(documentDate.getTime())) {
      documentDate = null;
    }
  } else {
    // Written format: 20 Jul 2026
    const writtenDateMatch = text.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{4})\b/i);
    if (writtenDateMatch) {
      documentDate = new Date(`${writtenDateMatch[1]} ${writtenDateMatch[2]} ${writtenDateMatch[3]}`);
      if (isNaN(documentDate.getTime())) {
        documentDate = null;
      }
    }
  }

  // Extract Amount (for bills and receipts)
  // Match patterns like "total: ₹840", "amount: Rs 840", "total paid 840"
  const amountMatch = text.match(/(?:total|amount|paid|mrp|grand\s+total|net\s+payable|sum\s+of)\s*(?:rs\.?|inr|₹)?\s*(\d+(?:\.\d{2})?)/i);
  if (amountMatch) {
    amount = parseFloat(amountMatch[1]);
  }

  // Extract Provider Name
  // Common hospital/lab/pharmacy providers
  const providers = [
    'apollo hospital', 'apollo pharmacy', 'aster labs', 'city scan center',
    'star health', 'health clinic', 'city hospital', 'max hospital', 'fortis'
  ];
  const lowerText = text.toLowerCase();
  for (const provider of providers) {
    if (lowerText.includes(provider)) {
      // Capitalize first letter of each word
      providerName = provider.replace(/\b\w/g, c => c.toUpperCase());
      break;
    }
  }

  return {
    documentDate,
    providerName,
    doctorName,
    amount
  };
}

module.exports = {
  classifyText,
  CATEGORIES
};

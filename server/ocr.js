const Tesseract = require('tesseract.js');
const pdfParse = require('pdf-parse');
const fs = require('fs');

async function extractTextFromImage(filePath) {
  try {
    const result = await Tesseract.recognize(filePath, 'eng');
    return result.data.text;
  } catch (error) {
    console.error('Error during image OCR:', error);
    throw error;
  }
}

async function extractTextFromPDF(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('Error during PDF parsing:', error);
    throw error;
  }
}

module.exports = {
  extractTextFromImage,
  extractTextFromPDF
};

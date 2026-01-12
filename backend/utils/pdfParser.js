
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

const parsePDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error('Failed to parse PDF file');
  }
};

const parseDOC = async (filePath) => {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  } catch (error) {
    throw new Error('Failed to parse DOC file');
  }
};

const parseResume = async (filePath, mimetype) => {
  if (mimetype === 'application/pdf') {
    return await parsePDF(filePath);
  } else if (
    mimetype === 'application/msword' ||
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return await parseDOC(filePath);
  } else {
    throw new Error('Unsupported file format');
  }
};

module.exports = { parseResume, parsePDF, parseDOC };
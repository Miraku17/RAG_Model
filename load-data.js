
const xlsx = require('xlsx');
const csv = require('csv-parse/sync');
const fs = require('fs');

function generateUid(propertyName, unit) {
  if (!propertyName || !unit) {
    return null;
  }
  const propertyCode = propertyName.split(' - ')[0];
  return `${propertyCode}_${unit}`;
}

function loadCsvData(filePath) {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const records = csv.parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  // remove total line
  const filteredRecords = records.filter(record => record['Property Name'] !== 'Total');

  return filteredRecords.map(record => {
    const uid = generateUid(record['Property Name'], record.Unit);
    return { ...record, UnitID: uid };
  });
}

function loadXlsxData(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(worksheet);
}

function mergeData(csvData, xlsxData) {
  const mergedData = [];
  const xlsxDataMap = new Map(xlsxData.map(row => [row.UnitID, row]));

  for (const csvRow of csvData) {
    const xlsxRow = xlsxDataMap.get(csvRow.UnitID);
    if (xlsxRow) {
      mergedData.push({ ...xlsxRow, ...csvRow });
    }
  }

  return mergedData;
}

function createDocuments(data) {
  return data.map(row => {
    let content = '';
    for (const [key, value] of Object.entries(row)) {
      if (value) {
        content += `${key}: ${value}\n`;
      }
    }
    return {
      pageContent: content,
      metadata: {
        UnitID: row.UnitID,
      },
    };
  });
}

function loadAndProcessData() {
  const csvData = loadCsvData('data/unit_vacancy_detail-20251119.csv');
  const xlsxData = loadXlsxData('data/Databok_Units_11-19-25.xlsx');
  const mergedData = mergeData(csvData, xlsxData);
  const documents = createDocuments(mergedData);
  return documents;
}

module.exports = {
    loadAndProcessData,
    createDocuments,
    mergeData,
    loadXlsxData,
    loadCsvData,
    generateUid
};

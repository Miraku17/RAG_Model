
const assert = require('assert');
const {
    generateUid,
    loadCsvData,
    loadXlsxData,
    mergeData,
    createDocuments,
} = require('./load-data.js');

function testGenerateUid() {
    console.log('Running test: testGenerateUid');
    const propertyName = 'S0002 - 101 Maple';
    const unit = 'D2';
    const expectedUid = 'S0002_D2';
    const actualUid = generateUid(propertyName, unit);
    assert.strictEqual(actualUid, expectedUid, 'UID generation failed');
    console.log('Passed test: testGenerateUid');
}

function testLoadCsvData() {
    console.log('Running test: testLoadCsvData');
    const csvData = loadCsvData('data/unit_vacancy_detail-20251119.csv');
    assert(Array.isArray(csvData), 'loadCsvData should return an array');
    assert(csvData.length > 0, 'CSV data should not be empty');
    assert(csvData[0].UnitID, 'CSV data should have UnitID');
    console.log('Passed test: testLoadCsvData');
}

function testLoadXlsxData() {
    console.log('Running test: testLoadXlsxData');
    const xlsxData = loadXlsxData('data/Databok_Units_11-19-25.xlsx');
    assert(Array.isArray(xlsxData), 'loadXlsxData should return an array');
    assert(xlsxData.length > 0, 'XLSX data should not be empty');
    console.log('Passed test: testLoadXlsxData');
}

function testMergeData() {
    console.log('Running test: testMergeData');
    const csvData = loadCsvData('data/unit_vacancy_detail-20251119.csv');
    const xlsxData = loadXlsxData('data/Databok_Units_11-19-25.xlsx');
    const mergedData = mergeData(csvData, xlsxData);
    assert(Array.isArray(mergedData), 'mergeData should return an array');
    assert(mergedData.length > 0, 'Merged data should not be empty');
    const mergedItem = mergedData[0];
    assert(mergedItem.UnitID, 'Merged data should have UnitID');
    assert(mergedItem['Property Name'], 'Merged data should have property name');
    assert(mergedItem['Address'], 'Merged data should have address');
    console.log('Passed test: testMergeData');
}

function testCreateDocuments() {
    console.log('Running test: testCreateDocuments');
    const csvData = loadCsvData('data/unit_vacancy_detail-20251119.csv');
    const xlsxData = loadXlsxData('data/Databok_Units_11-19-25.xlsx');
    const mergedData = mergeData(csvData, xlsxData);
    const documents = createDocuments(mergedData);
    assert(Array.isArray(documents), 'createDocuments should return an array');
    assert(documents.length > 0, 'Documents should not be empty');
    const document = documents[0];
    assert(document.pageContent, 'Document should have pageContent');
    assert(document.metadata, 'Document should have metadata');
    assert(document.metadata.UnitID, 'Document metadata should have UnitID');
    console.log('Passed test: testCreateDocuments');
}

try {
    testGenerateUid();
    testLoadCsvData();
    testLoadXlsxData();
    testMergeData();
    testCreateDocuments();
    console.log('All tests passed!');
} catch (error) {
    console.error('Tests failed:', error.message);
}

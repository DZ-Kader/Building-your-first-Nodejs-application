const { generateReport } = require('./reportGenerator');

const report = generateReport('Alice Dupont', [14, 12, 9, 16, 11]);
console.log(report);

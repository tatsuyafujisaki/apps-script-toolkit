function getRange_(
	sheet = SpreadsheetApp.getActiveSheet(),
): GoogleAppsScript.Spreadsheet.Range {
	return sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns());
}

function getRangeWithoutHeader_(
	sheet = SpreadsheetApp.getActiveSheet(),
): GoogleAppsScript.Spreadsheet.Range {
	// Frozen rows are the header. Sheets never lets every row be frozen, so at
	// least one row always remains.
	const headerRowCount = sheet.getFrozenRows();
	return sheet.getRange(
		headerRowCount + 1,
		1,
		sheet.getMaxRows() - headerRowCount,
		sheet.getMaxColumns(),
	);
}

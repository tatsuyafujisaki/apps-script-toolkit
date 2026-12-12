function beautifySpreadsheet(
	spreadsheet = SpreadsheetApp.getActiveSpreadsheet(),
): void {
	for (const sheet of spreadsheet.getSheets()) {
		getRange_(sheet)
			.setVerticalAlignment("middle")
			.setFontFamily("Arial")
			.setFontSize(10)
			.setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
		autoResizeAllColumnsAndRows_(sheet);
	}
}

function autoResizeAllColumnsAndRows_(
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	const lastColumn = sheet.getLastColumn();
	const lastRow = sheet.getLastRow();
	if (lastColumn === 0 || lastRow === 0) return;

	sheet.autoResizeColumns(1, lastColumn).autoResizeRows(1, lastRow);
}

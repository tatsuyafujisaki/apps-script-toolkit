function activateSheetByName_(
	name: string,
	spreadsheet = SpreadsheetApp.getActiveSpreadsheet(),
): void {
	spreadsheet.getSheetByName(name)?.activate();
}

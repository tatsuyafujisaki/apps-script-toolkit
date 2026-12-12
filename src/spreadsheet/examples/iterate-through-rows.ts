function iterateThroughRowsExample_(
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	for (const row of sheet.getDataRange().getValues()) {
		console.log(row);
	}
}

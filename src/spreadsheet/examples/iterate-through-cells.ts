function iterateThroughCellsExample_(
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	for (const row of sheet.getDataRange().getValues()) {
		for (const cell of row) {
			console.log(cell);
		}
	}
}

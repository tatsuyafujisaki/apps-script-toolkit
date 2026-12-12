function sortSheetByColumns_(
	columnPositions: number[],
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	const firstRow = sheet.getFrozenRows() + 1;
	const rowCount = sheet.getLastRow() - firstRow + 1;
	if (rowCount < 1) return;

	sheet
		.getRange(firstRow, 1, rowCount, sheet.getLastColumn())
		.sort(columnPositions.map((column) => ({ column, ascending: true })));
}

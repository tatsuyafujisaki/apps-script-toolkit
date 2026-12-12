function iterateThroughColumnsExample_(
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	const values = sheet.getDataRange().getValues();
	const columnCount = values[0]?.length ?? 0;
	for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
		const column = values.map((row) => row[columnIndex]);
		console.log(column);
	}
}

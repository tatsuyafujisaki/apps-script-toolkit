function addConditionalFormatRules_(
	rules: { formula: string; color: string }[],
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	const ranges = [getRangeWithoutHeader_(sheet)];
	sheet.setConditionalFormatRules([
		...sheet.getConditionalFormatRules(),
		...rules.map(({ formula, color }) =>
			SpreadsheetApp.newConditionalFormatRule()
				.setRanges(ranges)
				.whenFormulaSatisfied(formula)
				.setBackground(color)
				.build(),
		),
	]);
}

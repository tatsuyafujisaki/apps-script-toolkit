function drawMonthCalendar_(
	year = new Date().getFullYear(),
	month = new Date().getMonth() + 1 /* one-based */,
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	sheet.getParent().setSpreadsheetLocale("ja");
	const header = ["日付", "開始時刻", "終了時刻", "備考"];
	sheet.clearConditionalFormatRules();
	sheet.clear().getRange(1, 1, 1, header.length).setValues([header]);
	sheet.setFrozenRows(1);

	fillDaysInColumnA_(year, month, sheet);
	addConditionalFormatRules_(
		[
			{ formula: "=WEEKDAY($A2)=7", color: "#C9DAF8" }, // Saturday rows in blue
			{ formula: "=WEEKDAY($A2)=1", color: "#F4CCCC" }, // Sunday rows in red
		],
		sheet,
	);

	sheet.autoResizeColumns(1, sheet.getLastColumn());
}

function fillDaysInColumnA_(
	year: number,
	month: number,
	sheet = SpreadsheetApp.getActiveSheet(),
): void {
	const daysInMonth = new Date(year, month, 0).getDate();

	const dates = Array.from({ length: daysInMonth }, (_, day) => [
		new Date(year, month - 1 /* zero-based */, day + 1),
	]);

	sheet
		.getRange(2 /* excludes header row */, 1, dates.length, 1)
		.setValues(dates)
		.setNumberFormat("yyyy年m月d日(ddd)");
}

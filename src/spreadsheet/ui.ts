function showAlert(message = "🔔"): void {
	SpreadsheetApp.getUi().alert(message);
}

function showToast(
	message = "🍞",
	spreadsheet = SpreadsheetApp.getActiveSpreadsheet(),
): void {
	spreadsheet.toast(message);
}

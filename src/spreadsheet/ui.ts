function onOpen_(): void {
	SpreadsheetApp.getUi()
		.createMenu("🚀")
		.addItem("🎩 Alert!", "showAlert")
		.addItem("🍞 Toast!", "showToast")
		.addToUi();
}

function showAlert(message = "🔔"): void {
	SpreadsheetApp.getUi().alert(message);
}

function showToast(
	message = "🍞",
	spreadsheet = SpreadsheetApp.getActiveSpreadsheet(),
): void {
	spreadsheet.toast(message);
}

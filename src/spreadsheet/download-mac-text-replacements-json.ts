function onOpen(): void {
	SpreadsheetApp.getUi()
		.createMenu("📥")
		.addItem(
			"Download text replacements as JSON",
			"downloadMacTextReplacementsJson",
		)
		.addToUi();
}

function downloadMacTextReplacementsJson(
	spreadsheet = SpreadsheetApp.getActiveSpreadsheet(),
): void {
	const json = spreadsheet
		.getSheets()
		.flatMap((sheet) => sheet.getDataRange().getValues())
		.map(([shortcut = "", phrase = ""]) => ({
			shortcut: String(shortcut),
			phrase: String(phrase),
		}))
		.filter(({ shortcut, phrase }) => shortcut !== "" || phrase !== "");

	const encodedData = Utilities.base64Encode(
		JSON.stringify(json, null, 2),
		Utilities.Charset.UTF_8,
	);

	const html = HtmlService.createHtmlOutput(
		`
    <script>
      Object.assign(document.createElement('a'), {
        download: 'Text Substitutions.json',
        href: 'data:application/json;base64,${encodedData}',
      }).click();
      google.script.host.close();
    </script>
  `,
	)
		.setWidth(1)
		.setHeight(1);

	SpreadsheetApp.getUi().showModalDialog(html, "Downloading JSON ...");
}

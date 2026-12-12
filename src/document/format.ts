function formatLegalDocument(document = DocumentApp.getActiveDocument()): void {
	document
		.setLanguage("ja")
		.getBody()
		.setMarginTop(convertMillimetersToPoints_(35))
		.setMarginBottom(convertMillimetersToPoints_(27))
		.setMarginLeft(convertMillimetersToPoints_(30))
		.setMarginRight(convertMillimetersToPoints_(15))
		.editAsText()
		.setFontFamily("Sawarabi Mincho")
		.setFontSize(12);
}

function convertMillimetersToPoints_(millimeters: number): number {
	const MILLIMETERS_IN_INCH = 25.4;
	const POINTS_IN_INCH = 72;
	const POINTS_IN_MILLIMETER = POINTS_IN_INCH / MILLIMETERS_IN_INCH;
	return millimeters * POINTS_IN_MILLIMETER;
}

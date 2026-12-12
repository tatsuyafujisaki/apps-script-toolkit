// https://developers.google.com/apps-script/guides/services/authorization#limit_scope_to_the_current_document
/** @OnlyCurrentDoc */
function alertDocument(): void {
	DocumentApp.getUi().alert("Hello!");
}
